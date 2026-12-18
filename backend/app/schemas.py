from pydantic import BaseModel,Field,field_validator
from typing import Literal
from datetime import date
class RegisterCulture(BaseModel):
    wardId:Literal['ICU','EMER','MED','SURG','PAED','ONC'];specimen:Literal['Urine','Blood','Respiratory','Wound swab'];demo:Literal[True]
class ImportRequest(BaseModel):
    csv:str=Field(max_length=150000);filename:str=Field(max_length=120);demo:Literal[True]
class ResetRequest(BaseModel):
    confirmation:Literal['RESET SYNTHETIC DATA']
class DemoRequest(BaseModel):
    demo:Literal[True]
class Observation(BaseModel):
    sample_id:str=Field(pattern=r'^SYN-[A-Z0-9-]{1,40}$');ward_id:Literal['ICU','EMER','MED','SURG','PAED','ONC'];organism_code:Literal['ECOL','KLEB','PSEU','SAUR'];specimen:Literal['Urine','Blood','Respiratory','Wound swab'];collected_at:date;antibiotic_code:Literal['MER','CRO','CIP','GEN','TZP','COL','VAN','LZD'];result:Literal['S','I','R']
