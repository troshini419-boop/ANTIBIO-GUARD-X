from sqlalchemy import Column, String, Integer, Boolean, ForeignKey, UniqueConstraint
from sqlalchemy.orm import declarative_base
Base = declarative_base()
class Ward(Base):
    __tablename__='wards'
    id=Column(String,primary_key=True); name=Column(String,nullable=False); setting=Column(String,nullable=False); bed_count=Column(Integer,nullable=False)
class Organism(Base):
    __tablename__='organisms'
    code=Column(String,primary_key=True); name=Column(String,nullable=False); gram_stain=Column(String,nullable=False)
class Antibiotic(Base):
    __tablename__='antibiotics'
    code=Column(String,primary_key=True); name=Column(String,nullable=False); drug_class=Column(String,nullable=False)
class Culture(Base):
    __tablename__='cultures'
    id=Column(String,primary_key=True);sample_id=Column(String,unique=True,nullable=False);ward_id=Column(String,ForeignKey('wards.id'),index=True,nullable=False);organism_code=Column(String,ForeignKey('organisms.code'));specimen=Column(String,nullable=False);status=Column(String,nullable=False,default='pending');collected_at=Column(String,nullable=False,index=True);resulted_at=Column(String);priority=Column(String,default='routine',nullable=False);origin=Column(String,default='seed',nullable=False);is_baseline=Column(Boolean,default=True,nullable=False);baseline_pending=Column(Boolean,default=False,nullable=False)
class Susceptibility(Base):
    __tablename__='susceptibilities'
    id=Column(String,primary_key=True);culture_id=Column(String,ForeignKey('cultures.id',ondelete='CASCADE'),index=True,nullable=False);antibiotic_code=Column(String,ForeignKey('antibiotics.code'),index=True,nullable=False);result=Column(String,nullable=False)
    __table_args__=(UniqueConstraint('culture_id','antibiotic_code'),)
class Audit(Base):
    __tablename__='audit_events'
    id=Column(String,primary_key=True);action=Column(String,nullable=False);entity_id=Column(String);summary=Column(String,nullable=False);metadata_json=Column(String,nullable=False,default='{}');created_at=Column(String,nullable=False,index=True)
class ImportEvent(Base):
    __tablename__='import_events'
    id=Column(String,primary_key=True);filename=Column(String,nullable=False);status=Column(String,nullable=False);rows_accepted=Column(Integer,nullable=False,default=0);rows_rejected=Column(Integer,nullable=False,default=0);details=Column(String,nullable=False,default='{}');created_at=Column(String,nullable=False,index=True)
