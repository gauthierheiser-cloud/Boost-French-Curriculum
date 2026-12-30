import json,sys,glob
sys.path.insert(0,'.')
from parse import parse
def load():
    Q={}
    for f in sorted(glob.glob('qs/b*.py')):
        ns={}
        exec(open(f,encoding='utf-8').read(),ns)
        for name,v in ns.items():
            if name.startswith('Q') and isinstance(v,dict): Q.update(v)
    return Q
def patch(src,dst):
    s=open(src,encoding='utf-8').read()
    Q=load()
    items=parse(s)
    used=set();ins=[]
    for c in items:
        key=(c['k'],c['t'])
        if key in Q and c['lines']:
            assert key not in used,key
            used.add(key)
            new=[l for l in Q[key]]
            ins.append((c['arr_span'][1],','+','.join(json.dumps(l,ensure_ascii=False) for l in new)))
    missing=set(Q)-used
    print('patched',len(used),'missing',missing)
    for pos,txt in sorted(ins,reverse=True):
        s=s[:pos]+txt+s[pos:]
    open(dst,'w',encoding='utf-8').write(s)
if __name__=='__main__': patch(sys.argv[1],sys.argv[2])
