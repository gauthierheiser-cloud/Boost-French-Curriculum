import re
STR=r'"(?:[^"\\]|\\.)*"'
tok=re.compile(r'r=\{(maths):\[|\],(physique|francais|svt|histoire):\[|r\.(\w+)=\[|r\.(\w+)\.push\(|(?<![A-Za-z0-9_])t\(('+STR+'),('+STR+'),('+STR+r')(,\[((?:'+STR+r',?)*)\])?')
def parse(s):
    cur=None;out=[]
    for m in tok.finditer(s):
        if m.group(5) is None:
            cur=m.group(1) or m.group(2) or m.group(3) or m.group(4); continue
        if cur is None: continue
        arr=m.group(9)
        lines=re.findall(STR,arr) if arr is not None else None
        out.append(dict(k=cur,t=m.group(5)[1:-1],lines=lines,arr_end=(m.end(9)+0 if arr is not None else None),arr_span=(m.start(9),m.end(9)) if arr is not None else None))
    return out
if __name__=='__main__':
    s=open('final.html',encoding='utf-8').read()
    o=parse(s)
    print(len(o))
    from collections import OrderedDict
    d=OrderedDict()
    for c in o: d.setdefault(c['k'],[]).append((c['t'],None if c['lines'] is None else len(c['lines'])))
    for k,v in d.items(): print(k,v)
