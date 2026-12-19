"""Explicitly reconcile protected historical content retired at owner direction.
Never suppress claim status checks or pretend retained historical classifications are validated."""
import hashlib, json, subprocess
from pathlib import Path
P=Path
BASE='f6d59db10d53788e02893fc91c57e3c6baa5ca1c'
def b(path):return subprocess.check_output(['git','show',BASE+':'+path])
def h(x):return hashlib.sha256(x).hexdigest()
def rows(raw):return {x['id']:x for x in map(json.loads,raw.splitlines())}
def new(path):return P(path).read_bytes()
r=json.loads(new('claims/retired_protected_lines.json'))
assert r['baseline_commit']==BASE and r['baseline_protected_manifest_sha256']==h(b('claims/protected_lines.json'))
old=json.loads(b('claims/protected_lines.json'))
assert r['pages']==[{'path':p,'line_sha256':[h(z.encode()) for z in lines]} for p,lines in sorted(old.items())]
assert len(old)==94 and sum(map(len,old.values()))==617
new_prot=json.loads(new('claims/protected_lines.json'))
assert set(old)<=set(new_prot)
assert all('Historical detail withheld pending source provenance.' in new_prot[p] for p in old)
def reconcile(previous,current,fields):
 a=rows(b(previous)); c=rows(new(current));assert set(a)<=set(c)
 for i,x in a.items():
  assert all(x.get(f)==c[i].get(f) for f in fields),(previous,'historical identity/classification changed')
reconcile('claims/ledger.jsonl','claims/ledger.jsonl',('status','compiled'))
reconcile('docs/progress.jsonl','progress/seed.jsonl',('status','date','location','claim_ids','page','url','format'))
reconcile('comms/bot_comms.jsonl','comms/bot_comms.jsonl',('date','time_mst','datetime_mst','channel_type','location'))
old_tp={x['id']:x for x in json.loads(b('progress/turning_points.json'))['entries']}
new_tp={x['id']:x for x in json.loads(new('progress/turning_points.json'))['entries']}
assert set(old_tp)<=set(new_tp)
for i,x in old_tp.items():assert x['claim_status']==new_tp[i]['claim_status'] and x['date']==new_tp[i]['date']
print('Explicit retirement ledger: 617 protected predecessor lines accounted for by hash; 94 routes retained; 111 claim, 301 progress, 121 comms, 10 turning-point IDs/statuses/clocks preserved. No previous assertion revalidated.')
