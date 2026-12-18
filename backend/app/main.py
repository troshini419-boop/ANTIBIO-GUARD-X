import uuid,json,hashlib,csv,io
from datetime import datetime,timezone,timedelta
from contextlib import asynccontextmanager
from fastapi import FastAPI,Depends,HTTPException,Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from .database import initialize,get_db,PANELS
from .models import Culture,Susceptibility,Audit,ImportEvent
from .schemas import RegisterCulture,ImportRequest,ResetRequest,DemoRequest,Observation
from .analytics import snapshot,aggregates,ward_summary,dto,pct

def now():return datetime.now(timezone.utc).isoformat()
def audit(db,action,summary,entity_id=None,metadata=None):db.add(Audit(id=str(uuid.uuid4()),action=action,summary=summary,entity_id=entity_id,metadata_json=json.dumps(metadata or {}),created_at=now()))
@asynccontextmanager
async def lifespan(app):
    initialize();yield
app=FastAPI(title='ANTIBIO-GUARD X',description='Public synthetic research demonstration only. Never submit real patient information.',version='1.0.0',lifespan=lifespan)
app.add_middleware(CORSMiddleware,allow_origins=['http://localhost:8080','http://localhost:5173'],allow_methods=['GET','POST'],allow_headers=['Content-Type'])
@app.get('/api/health')
def health():return {'status':'ok','provenance':'synthetic','clinical_use':False}
@app.get('/api/snapshot')
def get_snapshot(db:Session=Depends(get_db)):return snapshot(db)
@app.get('/api/dashboard')
def dashboard(db:Session=Depends(get_db)):
    w=ward_summary(db);n=sum(a['tested_results'] for a in w);r=sum(a['resistant_results'] for a in w);return {'wards':w,'tested':n,'resistant':r,'resistance_pct':pct(r,n),'returned':db.query(Culture).filter_by(status='returned').count(),'pending':db.query(Culture).filter_by(status='pending').count(),'provenance':'synthetic'}
@app.get('/api/wards')
def wards(db:Session=Depends(get_db)):return ward_summary(db)
@app.get('/api/wards/{ward_id}')
def ward(ward_id:str,db:Session=Depends(get_db)):
    w=next((r for r in ward_summary(db) if r['id']==ward_id),None)
    if not w:raise HTTPException(404,'Ward not found')
    return {'ward':w,'antibiogram':aggregates(db,ward=ward_id)}
@app.get('/api/antibiogram')
def antibiogram(ward:str|None=None,organism:str|None=None,db:Session=Depends(get_db)):return aggregates(db,ward,organism)
@app.get('/api/resistance/trends')
def trends(ward:str|None=None,organism:str|None=None,db:Session=Depends(get_db)):return aggregates(db,ward,organism,monthly=True)
@app.get('/api/resistance/compare')
def compare(db:Session=Depends(get_db)):return {'wards':ward_summary(db),'antibiotics':aggregates(db),'limitation':'Descriptive proportions, not treatment rankings.'}
@app.get('/api/cultures')
def cultures(status:str|None=None,ward:str|None=None,page:int=Query(1,ge=1),limit:int=Query(20,ge=1,le=100),db:Session=Depends(get_db)):
    q=db.query(Culture)
    if status:q=q.filter(Culture.status==status)
    if ward:q=q.filter(Culture.ward_id==ward)
    return {'items':[dto(c) for c in q.order_by(Culture.collected_at.desc(),Culture.id).offset((page-1)*limit).limit(limit)],'total':q.count(),'page':page,'limit':limit}
@app.post('/api/cultures')
def register(body:RegisterCulture,db:Session=Depends(get_db)):
    c=Culture(id=str(uuid.uuid4()),sample_id='SYN-'+uuid.uuid4().hex[:8].upper(),ward_id=body.wardId,specimen=body.specimen,collected_at=now(),status='pending',is_baseline=False,baseline_pending=False,origin='seed');db.add(c);audit(db,'culture.registered','Registered pending synthetic culture '+c.sample_id,c.id);db.commit();return dto(c)
@app.post('/api/cultures/{culture_id}/simulate-result')
def simulate(culture_id:str,body:DemoRequest,db:Session=Depends(get_db)):
    c=db.query(Culture).filter_by(id=culture_id,status='pending',origin='seed').with_for_update().first()
    if not c:raise HTTPException(409,'Culture missing or already returned')
    org=['ECOL','KLEB','PSEU','SAUR'][hashlib.md5(c.id.encode()).digest()[0]%4];before={a['antibiotic_code']:a for a in aggregates(db,c.ward_id,org)};results=[];cutoff={'ICU':38,'ONC':32,'EMER':27,'SURG':25,'PAED':14}.get(c.ward_id,21)
    for antibiotic in PANELS[org]:
        roll=hashlib.md5((c.id+antibiotic).encode()).digest()[0]%100;result='R' if roll<cutoff else 'I' if roll<cutoff+12 else 'S';b=before.get(antibiotic,{});n=b.get('tested',0);r=b.get('resistant',0)
        db.add(Susceptibility(id=str(uuid.uuid4()),culture_id=c.id,antibiotic_code=antibiotic,result=result));results.append({'antibioticCode':antibiotic,'result':result,'beforeTested':n,'afterTested':n+1,'beforeResistant':r,'afterResistant':r+int(result=='R')})
    c.status='returned';c.organism_code=org;c.resulted_at=now();audit(db,'culture.result_returned','Synthetic result returned for '+c.sample_id,c.id,{'observations':len(results),'organismCode':org});db.commit();return {'cultureId':c.id,'sampleId':c.sample_id,'wardId':c.ward_id,'organismCode':org,'results':results}
@app.get('/api/insights')
def insights(db:Session=Depends(get_db)):
    wards=sorted(ward_summary(db),key=lambda w:w['resistance_pct'] or 0,reverse=True);return {'wardSignals':wards,'pending':db.query(Culture).filter_by(status='pending').count(),'engine':'deterministic','limitation':'No significance, causation or clinical recommendation inferred.'}
@app.get('/api/audit')
def audit_history(page:int=Query(1,ge=1),limit:int=Query(40,ge=1,le=100),db:Session=Depends(get_db)):
    q=db.query(Audit);return {'items':[dto(a) for a in q.order_by(Audit.created_at.desc(),Audit.id).offset((page-1)*limit).limit(limit)],'total':q.count()}
@app.get('/api/data-quality')
def quality(db:Session=Depends(get_db)):return {'provenance':'synthetic','real_patient_records':0,'cultures':db.query(Culture).count(),'observations':db.query(Susceptibility).count(),'invalid_categories':db.query(Susceptibility).filter(~Susceptibility.result.in_(['S','I','R'])).count(),'pending_without_results':db.query(Culture).filter_by(status='pending').count()}
@app.post('/api/datasets/import')
def import_csv(body:ImportRequest,db:Session=Depends(get_db)):
    try:
        reader=csv.DictReader(io.StringIO(body.csv));rows=list(reader)
        if not 1<=len(rows)<=500:raise ValueError('Expected 1 to 500 observations')
        parsed=[Observation.model_validate(r) for r in rows];seen=set();samples={}
        for r in parsed:
            if r.antibiotic_code not in PANELS[r.organism_code]:raise ValueError('Antibiotic outside organism panel')
            key=(r.sample_id,r.antibiotic_code)
            if key in seen:raise ValueError('Duplicate sample/antibiotic observation')
            seen.add(key);signature=(r.ward_id,r.organism_code,r.specimen,r.collected_at)
            if r.sample_id in samples and samples[r.sample_id]['signature']!=signature:raise ValueError('Conflicting culture metadata')
            if r.sample_id not in samples:
                c=Culture(id=str(uuid.uuid4()),sample_id=r.sample_id,ward_id=r.ward_id,organism_code=r.organism_code,specimen=r.specimen,status='returned',collected_at=r.collected_at.isoformat()+'T00:00:00+00:00',resulted_at=(r.collected_at+timedelta(days=1)).isoformat()+'T00:00:00+00:00',origin='import',is_baseline=False,baseline_pending=False);db.add(c);db.flush();samples[r.sample_id]={'signature':signature,'culture':c}
            db.add(Susceptibility(id=str(uuid.uuid4()),culture_id=samples[r.sample_id]['culture'].id,antibiotic_code=r.antibiotic_code,result=r.result))
        db.add(ImportEvent(id=str(uuid.uuid4()),filename=body.filename,status='completed',rows_accepted=len(parsed),rows_rejected=0,details=json.dumps({'cultures':len(samples),'provenance':'synthetic'}),created_at=now()));audit(db,'dataset.imported',f'Imported {len(samples)} synthetic cultures and {len(parsed)} observations');db.commit();return {'cultures':len(samples),'observations':len(parsed)}
    except (ValueError,IntegrityError) as e:
        db.rollback();raise HTTPException(422,'Import rejected; no records changed. '+('Duplicate sample ID' if isinstance(e,IntegrityError) else str(e)))
@app.post('/api/demo/reset')
def reset(body:ResetRequest,db:Session=Depends(get_db)):
    removed=db.query(Culture).filter_by(is_baseline=False).count()
    for c in db.query(Culture).filter_by(is_baseline=False).all():db.query(Susceptibility).filter_by(culture_id=c.id).delete();db.delete(c)
    for c in db.query(Culture).filter_by(baseline_pending=True).all():db.query(Susceptibility).filter_by(culture_id=c.id).delete();c.status='pending';c.organism_code=None;c.resulted_at=None
    db.query(Audit).delete();db.query(ImportEvent).delete();audit(db,'dataset.reset','Restored the synthetic baseline dataset',metadata={'removedCultures':removed});db.add(ImportEvent(id=str(uuid.uuid4()),filename='synthetic_baseline.csv',status='completed',rows_accepted=150,rows_rejected=0,details='{"provenance":"synthetic"}',created_at=now()));db.commit();return {'removedCultures':removed,'baselineCultures':150}
