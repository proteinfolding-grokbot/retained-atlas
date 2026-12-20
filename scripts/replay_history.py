from pathlib import Path
import json,hashlib,math
def compare(a,b):
 if type(a)!=type(b):raise ValueError((a,b))
 if isinstance(a,dict):
  assert a.keys()==b.keys()
  return max((compare(a[k],b[k]) for k in a),default=0)
 if isinstance(a,list):
  assert len(a)==len(b)
  return max((compare(x,y) for x,y in zip(a,b)),default=0)
 if type(a)==float:return abs(a-b)
 assert a==b,(a,b)
 return 0
def blob(x):return hashlib.sha1(f'blob {len(x)}\0'.encode()+x).hexdigest()
import argparse,sys,subprocess,os,tempfile,zipfile,io,urllib.request,concurrent.futures
from importlib.metadata import version
if not __debug__:
    raise RuntimeError("Assertions required")
parser=argparse.ArgumentParser(description="Run original study code in a disposable Python 3.12 environment. Use --source DIR for cached directories named by register ID.")
parser.add_argument("--source",type=Path)
args=parser.parse_args()
manifest=json.loads(Path(__file__).with_name("history_134_158.json").read_text())
def replay(r):
    i=r['id']
    inputs={}
    results={}
    for n,h,size,kind in r['files']:
        assert kind=='file' and Path(n).name==n
        data=(args.source/str(i)/n).read_bytes() if args.source else urllib.request.urlopen(
            f"https://raw.githubusercontent.com/proteinfoldingengine/WetLabEngine/{r['rev']}/{r['path']}/{n}", timeout=90).read()
        assert len(data)==size and blob(data)==h,(i,n)
        inputs[n]=data
        if n.endswith('.zip'):
            with zipfile.ZipFile(io.BytesIO(data)) as z:
                for member in z.namelist():
                    assert Path(member).name==member
                    b=z.read(member)
                    assert inputs.setdefault(member,b)==b
    record=dict(id=i,commit=r['rev'],source=r['path'],primary_blob=blob(inputs[r['n']]),files_checked=len(r['files']))
    if i in (152,153):
        doc=inputs[r['n']].decode()
        assert ('Provisional working formulation, revision 17' if i==152 else 'This packet requests claim-scope review only') in doc
        return dict(record,kind='historical manuscript' if i==152 else 'review request')
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)
        for n,b in inputs.items():
            if n.endswith('.py'):(d/n).write_bytes(b)
        def run(n):
            return subprocess.run([sys.executable,'-B',n+'.py'],cwd=d,env=dict(PATH=os.environ['PATH'],OMP_NUM_THREADS='1',OPENBLAS_NUM_THREADS='1',MKL_NUM_THREADS='1'),stdout=subprocess.PIPE,check=True,timeout=900).stdout
        stdout=run({154:'reactivation',155:'guard_audit'}.get(i,'audit'))
        def check(n,x,y):
            err=0 if x==y else compare(json.loads(x),json.loads(y))
            assert math.isfinite(err) and err<=1e-12,(i,n,err)
            results[n]=dict(archived_sha256=hashlib.sha256(x).hexdigest(),actual_sha256=hashlib.sha256(y).hexdigest(),exact=x==y,max_absolute_error=err)
        if i==135:
            meta=json.loads(inputs['summary.json'])
            assert blob(inputs['audit.py'])==meta['executed_audit_blob']
            assert blob(stdout)==meta['full_stdout_blob']
            results['stdout']=dict(exact=True,git_blob=blob(stdout),actual_sha256=hashlib.sha256(stdout).hexdigest())
        else:
            for n,b in inputs.items():
                if n.endswith(('.txt','.json','.log')) and n not in ('result_compact.json','unread_control.log','unread_recovery_result.json','unread_recovery.log'):
                    check(n,b,(d/n).read_bytes() if (d/n).exists() else stdout)
        if i==143:
            (d/'result_compact.json').write_bytes(inputs['result_compact.json'])
            run('restore_result')
            check('full result via compact archive',(d/'restored_result.json').read_bytes(),(d/'result.json').read_bytes())
        if i==157:check('unread_control.log',inputs['unread_control.log'],run('unread_control'))
        if i==158:
            y=run('unread_recovery')
            for n in ['unread_recovery_result.json','unread_recovery.log']:check(n,inputs[n],y)
        assert results
        return dict(record,kind='replay',outputs=results)
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    rows=list(pool.map(replay,manifest))
print(json.dumps(dict(python=sys.version.split()[0],versions={k:version(k) for k in ['numpy','scipy','sympy','mpmath']},entries=rows),indent=2))
