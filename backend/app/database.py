import os,json,uuid
from pathlib import Path
from sqlalchemy import create_engine,event
from sqlalchemy.orm import sessionmaker
from .models import Base,Ward,Organism,Antibiotic,Culture,Susceptibility,Audit,ImportEvent
DATABASE_URL=os.getenv('DATABASE_URL','sqlite:///./antibio_guard.db')
engine=create_engine(DATABASE_URL,connect_args={'check_same_thread':False} if DATABASE_URL.startswith('sqlite') else {})
if DATABASE_URL.startswith('sqlite'):
    @event.listens_for(engine,'connect')
    def enable_fk(connection,record):
        connection.execute('PRAGMA foreign_keys=ON')
SessionLocal=sessionmaker(bind=engine,expire_on_commit=False)
WARDS=[('ICU','Intensive Care','Critical care',32),('EMER','Emergency Medicine','Acute care',46),('MED','General Medicine','Inpatient',64),('SURG','Surgical Unit','Perioperative',38),('PAED','Paediatrics','Inpatient',28),('ONC','Oncology','Immunocompromised care',24)]
ORGANISMS=[('ECOL','Escherichia coli','Gram-negative'),('KLEB','Klebsiella pneumoniae','Gram-negative'),('PSEU','Pseudomonas aeruginosa','Gram-negative'),('SAUR','Staphylococcus aureus','Gram-positive')]
ANTIBIOTICS=[('MER','Meropenem','Carbapenem'),('CRO','Ceftriaxone','Cephalosporin'),('CIP','Ciprofloxacin','Fluoroquinolone'),('GEN','Gentamicin','Aminoglycoside'),('TZP','Piperacillin–tazobactam','Beta-lactam / inhibitor'),('COL','Colistin','Polymyxin'),('VAN','Vancomycin','Glycopeptide'),('LZD','Linezolid','Oxazolidinone')]
PANELS={'ECOL':['MER','CRO','CIP','GEN','TZP','COL'],'KLEB':['MER','CRO','CIP','GEN','TZP','COL'],'PSEU':['MER','CIP','GEN','TZP','COL'],'SAUR':['CIP','GEN','VAN','LZD']}
def initialize():
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        if db.query(Ward).count():return
        db.add_all([Ward(id=a,name=b,setting=c,bed_count=d) for a,b,c,d in WARDS]);db.add_all([Organism(code=a,name=b,gram_stain=c) for a,b,c in ORGANISMS]);db.add_all([Antibiotic(code=a,name=b,drug_class=c) for a,b,c in ANTIBIOTICS]);db.flush()
        seed=json.loads((Path(__file__).resolve().parents[2]/'data'/'baseline.json').read_text()) if (Path(__file__).resolve().parents[2]/'data'/'baseline.json').exists() else json.loads((Path('/data-source')/'baseline.json').read_text())
        for row in seed['cultures']:
            row['is_baseline']=row['is_baseline']=='true';row['baseline_pending']=row['baseline_pending']=='true';db.add(Culture(**row))
        db.flush();db.add_all([Susceptibility(**row) for row in seed['observations']]);db.add(Audit(id=str(uuid.uuid4()),action='dataset.seeded',summary='Seeded 144 returned and 6 pending synthetic cultures',metadata_json='{"provenance":"synthetic"}',created_at='2026-12-17T08:00:00+00:00'));db.add(ImportEvent(id=str(uuid.uuid4()),filename='synthetic_baseline.csv',status='completed',rows_accepted=150,rows_rejected=0,details='{"source":"deterministic_seed","provenance":"synthetic"}',created_at='2026-12-17T08:00:00+00:00'));db.commit()
def get_db():
    with SessionLocal() as db:yield db
