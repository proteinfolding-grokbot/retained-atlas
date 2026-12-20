"""Run in an isolated Python 3.12 environment with NumPy 2.3.5 and SymPy 1.14.
Pass a second directory containing the NumPy 2.5.5 wheel installed with --target.
This script executes only the pinned study scripts after checking their Git IDs.
"""
import argparse,hashlib,json,os,subprocess,sys,tempfile,urllib.request
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('wheel',type=Path)
parser.add_argument('--cache',type=Path)
args=parser.parse_args()
manifest=json.loads((Path(__file__).parents[1]/'docs/recovered-helpers.json').read_text())
def blob(b):return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
def compare(a,b,key=''):
    if type(a)!=type(b):raise ValueError(key)
    if isinstance(a,dict):
        if a.keys()!=b.keys():raise ValueError(key)
        for k in a:yield from compare(a[k],b[k],key+'/'+k)
    elif isinstance(a,list):
        for j,(x,y) in enumerate(zip(a,b,strict=True)):yield from compare(x,y,key+'/'+str(j))
    elif a!=b:
        if not isinstance(a,float):raise ValueError(key)
        yield dict(field=key,archive=a,alternate=b,absolute_difference=abs(a-b))

def run(row):
    i=row['id']
    outputs=[]
    info={}
    with tempfile.TemporaryDirectory() as name:
        d=Path(name)
        for n,pin in row['inputs'].items():
            if args.cache:
                b=(args.cache/str(i)/n).read_bytes()
            else:
                u='https://api.github.com/repos/proteinfoldingengine/WetLabEngine/git/blobs/'+pin
                req=urllib.request.Request(u,headers={'Accept':'application/vnd.github.raw+json'})
                b=urllib.request.urlopen(req,timeout=40).read()
                if b.startswith(b'{'):
                    import base64
                    b=base64.b64decode(json.loads(b)['content'])
            if blob(b)!=pin:raise ValueError(n)
            (d/n).write_bytes(b)
        for version in ['2.3.5','2.5.5']:
            env=dict(PATH=os.environ['PATH'],OPENBLAS_NUM_THREADS='1',OMP_NUM_THREADS='1',MKL_NUM_THREADS='1',PYTHONHASHSEED='0')
            if version=='2.5.5':env['PYTHONPATH']=str(args.wheel.resolve())
            def execute(*cmd):return subprocess.check_output([sys.executable,'-B',*cmd],cwd=d,env=env)
            installed=execute('-c','import numpy,sympy;print(numpy.__version__,sympy.__version__)').decode().split()
            if installed!=[version,'1.14.0']:raise ValueError(installed)
            b=execute(*row['command'].split()[2:])
            outputs.append(json.loads(b))
            info[version]=dict(bytes=len(b),git_blob=blob(b),sha256=hashlib.sha256(b).hexdigest())
        delta=list(compare(*outputs))
        return dict(id=i,outputs=info,archive_hash_matched=info['2.3.5']['sha256']==row['stdout_sha256'],differences=delta)
print(json.dumps(dict(python=sys.version.split()[0],checks=[run(r) for r in manifest if r['id'] in (103,112)]),indent=2))
