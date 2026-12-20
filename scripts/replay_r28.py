"""Run in an isolated Python 3.12 environment. Fetches only pinned public inputs.
Use --source DIR to take the same files from a local cache grouped by entry number.
Stdout is the JSON receipt. No packages are installed and original files stay unchanged.
"""
from pathlib import Path
import argparse
import base64
import hashlib
import importlib.metadata
import io
import json
import os
import subprocess
import sys
import tarfile
import tempfile
import urllib.parse
import urllib.request

if not __debug__:
    raise RuntimeError('Assertions must be enabled')
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path)
parser.add_argument('--only', nargs='+')
args = parser.parse_args()
manifest = json.loads(Path(__file__).with_name('r28_inputs.json').read_text())
repo = 'proteinfoldingengine/WetLabEngine'
env = dict(os.environ, MPLBACKEND='Agg', OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1',
           MKL_NUM_THREADS='1', PYTHONDONTWRITEBYTECODE='1')
for key in ['PYTHONPATH','PYTHONOPTIMIZE','PYTHONSTARTUP']:
    env.pop(key, None)
receipt = {'python':sys.version.split()[0], 'dependencies':{k:importlib.metadata.version(k)
           for k in ('scipy','numpy','matplotlib','pillow','sympy','mpmath')}, 'entries':{}}

def digest(b):
    return hashlib.sha256(b).hexdigest()

def fetch(i, entry, n, spec):
    if args.source:
        data = (args.source/i/n).read_bytes()
    elif spec.get('by_blob'):
        url = f'https://api.github.com/repos/{repo}/git/blobs/' + spec['blob']
        data = base64.b64decode(json.load(urllib.request.urlopen(url,timeout=60))['content'])
    else:
        path = urllib.parse.quote(entry['path'] + '/' + n)
        url = f'https://raw.githubusercontent.com/{repo}/' + entry['version'] + '/' + path
        data = urllib.request.urlopen(url,timeout=60).read()
    assert digest(data) == spec['sha256'], n
    assert hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest() == spec['blob'], n
    return data

def check(i, work):
    entry = manifest[i]
    frozen = {n:fetch(i,entry,n,s) for n,s in entry['files'].items()}
    for n, data in list(frozen.items()):
        if n.endswith(('.xz','.xz.b64')):
            if n.endswith('.b64'):
                data = base64.b64decode(data)
            with tarfile.open(fileobj=io.BytesIO(data),mode='r:xz') as tar:
                for f in tar:
                    assert f.isfile() and Path(f.name).name == f.name and f.name not in frozen
                    frozen[f.name] = tar.extractfile(f).read()
    for n,b in frozen.items():
        if n.endswith('.py'):
            assert Path(n).name == n
            (work/n).write_bytes(b)
    result = {'version':entry['version'],'checks':{}}
    def run(*cmd):
        return subprocess.run([sys.executable,*cmd],env={**env,'MPLCONFIGDIR':str(work/'mpl')},
                              cwd=work,capture_output=False,stdout=subprocess.PIPE,
                              check=True,timeout=600).stdout
    def exact(name,data=None):
        if data is None:
            data = (work/name).read_bytes()
        assert data == frozen[name], (i,name,digest(data),digest(frozen[name]))
        result['checks'][name] = {'bytes':len(data),'sha256':digest(data),'comparison':'byte-identical'}
    if i == '46':
        tests = run('-c',"""import inspect,test_visual_simulation,test_w_holonomy
for m in (test_visual_simulation,test_w_holonomy):
    for n,f in inspect.getmembers(m,inspect.isfunction):
        if n.startswith('test_'):
            f()
            print(n)""").decode().splitlines()
        assert len(tests) == 4
        result['direct_tests'] = tests
        run('visual_w_holonomy_simulation.py','--output-dir','visual_output')
        for n in frozen:
            if n.startswith('visual_output/'):
                exact(n)
    elif i == '47':
        run('holonomy_landscape_phase2.py','--samples','500')
        for n in frozen:
            if n.startswith('phase2_output/'):
                exact(n)
        (work/'counter.json').write_bytes(frozen['pure_rotoreflection_counterexample.json'])
        result['counterexample_angle'] = float(run('-c',"""import json,numpy as np
from holonomy_landscape_phase2 import analyze_state
x=json.load(open('counter.json'))
a=np.array([complex(*v) for v in x['state_amplitudes']])
r=analyze_state(np.outer(a,a.conj()))
assert r['full_rank'] and r['parity']==-1 and abs(r['angle_radians']-x['rotoreflection_angle_radians'])<1e-12
print(r['angle_radians'])"""))
    elif i in ('164','165'):
        run('audit.py')
        exact('result.json')
        if i == '165':
            run('pack_certificate.py')
            exact('certificate_packed.json')
            assert digest((work/'certificate.json').read_bytes()) == json.loads(frozen['certificate_packed.json'])['sha256']
    elif i == '167':
        run('audit.py')
        run('conditional.py')
        raw = (work/'result.json').read_bytes()
        s = json.loads(raw)
        rows = s.pop('rows')
        assert len(rows)==36 and s['total_histories']==1179648
        s['max_trace_normalization_error'] = max(abs(r['trace_mean']-1) for r in rows)
        s['max_tradeoff_quadrature_error'] = max(abs(r['tv_y']-(1-r['p_recovery'])/2) for r in rows)
        s['max_concurrence_quadrature_error'] = max(abs(r['G']-r['G_exact']) for r in rows)
        s['qutrit_half_strength'] = [{k:r[k] for k in ('n','p_recovery','tv_y','G','G_exact','unread_TD')}
                                     for r in rows if r['d']==3 and r['eta']==.5]
        cond = (work/'conditional_result.json').read_bytes()
        s['conditional'] = json.loads(cond)
        assert s == json.loads(frozen['summary.json'])
        result['checks']['summary.json'] = {'comparison':'all reconstructed fields equal',
            'raw_sha256':digest(raw),'conditional_sha256':digest(cond),'archived_sha256':digest(frozen['summary.json'])}
    elif i in ('169','173'):
        exact('result.json',run('audit.py'))
        if i=='173':
            exact('directional.json',run('directional.py'))
    elif i=='172':
        exact('result.json',run('study.py'))
        result['process_verifier_stdout_sha256'] = digest(run('verify_process_phase.py'))
        exact('boundary.json',run('boundary.py'))
    elif i=='32':
        exact('MUTUAL_REFERENCE_REPLAY.txt',run('coherence_reference.py'))
        result['different_program_stdout_sha256'] = digest(run('mutual_reference.py'))
    elif i in ('4','5'):
        name = 'record_limit' if i=='4' else 'exchange_cost'
        exact(name+'.txt',run(name+'.py'))
    else:
        raise ValueError(i)
    return result

for i in args.only or manifest:
    with tempfile.TemporaryDirectory() as folder:
        receipt['entries'][i] = check(i,Path(folder))
        print('verified', i, file=sys.stderr)
print(json.dumps(receipt,indent=2))
