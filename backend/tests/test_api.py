import os,tempfile
os.environ['DATABASE_URL']='sqlite:///'+tempfile.mktemp(suffix='.db')
from fastapi.testclient import TestClient
from app.main import app
from app.database import initialize
initialize()
client=TestClient(app)
def test_health():assert client.get('/api/health').json()['status']=='ok'
def test_seed_and_calculations():
    r=client.get('/api/dashboard').json();assert r['returned']==144;assert r['pending']==6;assert r['tested']==756;assert r['resistance_pct']==round(r['resistant']/r['tested']*100,1)
def test_all_read_endpoints():
    for endpoint in ['/api/snapshot','/api/wards','/api/wards/ICU','/api/antibiogram','/api/resistance/trends','/api/resistance/compare','/api/cultures','/api/insights','/api/audit','/api/data-quality']:
        assert client.get(endpoint).status_code==200,endpoint
    assert client.get('/api/wards/UNKNOWN').status_code==404
    assert client.get('/api/cultures?limit=999').status_code==422
def test_culture_loop_and_audit():
    before=client.get('/api/dashboard').json();c=client.get('/api/cultures?status=pending').json()['items'][0]
    response=client.post(f"/api/cultures/{c['id']}/simulate-result",json={'demo':True});assert response.status_code==200
    r=response.json();assert len(r['results']) in [4,5,6];assert all(x['afterTested']==x['beforeTested']+1 for x in r['results'])
    after=client.get('/api/dashboard').json();assert after['returned']==before['returned']+1;assert after['tested']==before['tested']+len(r['results'])
    assert client.get('/api/audit').json()['items'][0]['action']=='culture.result_returned'
    assert client.post(f"/api/cultures/{c['id']}/simulate-result",json={'demo':True}).status_code==409
    client.post('/api/demo/reset',json={'confirmation':'RESET SYNTHETIC DATA'})
def test_register_and_reset():
    r=client.post('/api/cultures',json={'wardId':'ICU','specimen':'Blood','demo':True});assert r.status_code==200;assert r.json()['status']=='pending'
    assert client.post('/api/demo/reset',json={'confirmation':'WRONG'}).status_code==422
    assert client.post('/api/demo/reset',json={'confirmation':'RESET SYNTHETIC DATA'}).status_code==200
    assert client.get('/api/dashboard').json()['pending']==6
CSV='sample_id,ward_id,organism_code,specimen,collected_at,antibiotic_code,result\nSYN-TEST-001,ICU,KLEB,Blood,2026-12-17,MER,R\n'
def test_import_and_atomic_validation():
    before=client.get('/api/dashboard').json()['tested']
    assert client.post('/api/datasets/import',json={'csv':CSV+'SYN-TEST-002,ICU,KLEB,Blood,2026-12-17,VAN,R\n','filename':'invalid.csv','demo':True}).status_code==422
    assert client.get('/api/dashboard').json()['tested']==before
    assert client.post('/api/datasets/import',json={'csv':CSV,'filename':'valid.csv','demo':True}).json()=={'cultures':1,'observations':1}
    assert client.get('/api/dashboard').json()['tested']==before+1
    assert client.post('/api/datasets/import',json={'csv':CSV,'filename':'duplicate.csv','demo':True}).status_code==422
    assert client.get('/api/dashboard').json()['tested']==before+1
    client.post('/api/demo/reset',json={'confirmation':'RESET SYNTHETIC DATA'})
