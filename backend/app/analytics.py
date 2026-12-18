import json
from sqlalchemy import func,case
from .models import Ward,Organism,Antibiotic,Culture,Susceptibility,Audit,ImportEvent
from datetime import datetime,timezone

def dto(row):
    result={c.name:getattr(row,c.name) for c in row.__table__.columns if c.name!='metadata_json'}
    if isinstance(row,Audit):result['metadata']=json.loads(row.metadata_json)
    if isinstance(row,ImportEvent):result['details']=json.loads(row.details)
    return result

def pct(part,total):return round(part/total*100,1) if total else None

def aggregates(db,ward=None,organism=None,monthly=False):
    q=db.query(Culture.ward_id,Ward.name.label('ward_name'),Culture.organism_code,Organism.name.label('organism_name'),Susceptibility.antibiotic_code,Antibiotic.name.label('antibiotic_name'),Antibiotic.drug_class,func.count(Susceptibility.id).label('tested'),func.sum(case((Susceptibility.result=='S',1),else_=0)).label('susceptible'),func.sum(case((Susceptibility.result=='I',1),else_=0)).label('intermediate'),func.sum(case((Susceptibility.result=='R',1),else_=0)).label('resistant')).join(Culture,Susceptibility.culture_id==Culture.id).join(Ward,Ward.id==Culture.ward_id).join(Organism,Organism.code==Culture.organism_code).join(Antibiotic,Antibiotic.code==Susceptibility.antibiotic_code).filter(Culture.status=='returned')
    if ward:q=q.filter(Culture.ward_id==ward)
    if organism:q=q.filter(Culture.organism_code==organism)
    columns=[Culture.ward_id,Ward.name,Culture.organism_code,Organism.name,Susceptibility.antibiotic_code,Antibiotic.name,Antibiotic.drug_class]
    if monthly:
        month=func.substr(Culture.resulted_at,1,7);q=q.add_columns(month.label('month'));columns.append(month)
    result=[]
    for row in q.group_by(*columns).all():
        d=dict(row._mapping);d['resistance_pct']=pct(d['resistant'],d['tested']);d['susceptibility_pct']=pct(d['susceptible'],d['tested']);d['organism_code']=d.pop('organism_code',d.get('organism_code'))
        if monthly:d['month_start']=d.pop('month')+'-01'
        result.append(d)
    return sorted(result,key=lambda r:(r.get('month_start',''),r['ward_id'],r['organism_code'],r['antibiotic_code']))

def ward_summary(db):
    result=[]
    for w in db.query(Ward).order_by(Ward.id):
        n,r=db.query(func.count(Susceptibility.id),func.sum(case((Susceptibility.result=='R',1),else_=0))).join(Culture,Susceptibility.culture_id==Culture.id).filter(Culture.ward_id==w.id,Culture.status=='returned').one()
        d=dto(w);d.update(tested_results=n,resistant_results=r or 0,resistance_pct=pct(r or 0,n),returned_cultures=db.query(Culture).filter_by(ward_id=w.id,status='returned').count(),pending_cultures=db.query(Culture).filter_by(ward_id=w.id,status='pending').count(),last_resulted_at=db.query(func.max(Culture.resulted_at)).filter_by(ward_id=w.id).scalar());result.append(d)
    return result

def snapshot(db):
    return {'wards':ward_summary(db),'antibiogram':aggregates(db),'trends':aggregates(db,monthly=True),'organisms':[dto(o) for o in db.query(Organism).order_by(Organism.code)],'antibiotics':[dto(a) for a in db.query(Antibiotic).order_by(Antibiotic.code)],'pending':[dto(c) for c in db.query(Culture).filter_by(status='pending').order_by(Culture.collected_at.desc()).limit(30)],'cultures':[dto(c) for c in db.query(Culture).filter_by(status='returned').order_by(Culture.resulted_at.desc(),Culture.id).limit(40)],'returnedCount':db.query(Culture).filter_by(status='returned').count(),'audit':[dto(a) for a in db.query(Audit).order_by(Audit.created_at.desc()).limit(40)],'imports':[dto(i) for i in db.query(ImportEvent).order_by(ImportEvent.created_at.desc()).limit(20)],'updatedAt':datetime.now(timezone.utc).isoformat()}
