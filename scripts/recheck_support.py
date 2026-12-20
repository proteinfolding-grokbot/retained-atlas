"""Run two chart validations with the same basis restriction for both codewords.
Argument: directory of the pinned PR368 suite. Original files remain untouched.
"""
from pathlib import Path
import tempfile,shutil,subprocess,sys,os,json
root=Path(sys.argv[1])
for tag,name in [('02','lemma_validation'),('03','lemma_mu_validation')]:
    src=next(root.glob(tag+'_*'))
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)
        for f in src.glob('*.py'):shutil.copy(f,d)
        file=d/'kl_checker.py'
        text=file.read_text()
        marker='    return {(a,b): T[a]@'
        assert text.count(marker)==1
        # The omitted rows and columns are zero for every coefficient matrix.
        # Each reduced block loses only zero rows and zero columns, so its
        # nonzero singular values and diagonal and entry tests are unchanged.
        file.write_text(text.replace(marker,'''    rows=np.logical_or.reduce([np.any(A!=0,axis=1) for A in T])
    cols=np.logical_or.reduce([np.any(A!=0,axis=0) for A in T])
    T=[A[rows][:,cols] for A in T]
'''+marker))
        result=subprocess.check_output([sys.executable,'-B',name+'.py'],cwd=d,env=dict(PATH=os.environ['PATH'],OPENBLAS_NUM_THREADS='1',OMP_NUM_THREADS='1'))
        stored=json.loads((src/(name+'.out.json')).read_text())
        if tag=='02':
            fresh=json.loads(result)
            assert stored==fresh
            print(name,fresh['random_instances'])
        else:
            import ast
            lines=result.decode().splitlines()
            prefix=ast.literal_eval(lines[stored['instances']-1].split(' ',1)[1].rsplit(' ',1)[0])
            assert dict(prefix,instances=stored['instances'])==stored
            fresh=json.loads((d/(name+'.out.json')).read_text())
            assert fresh['instances']==24 and fresh.get('DISAGREE',0)==0
            print(name,'matched prefix',stored,'full run',fresh)
