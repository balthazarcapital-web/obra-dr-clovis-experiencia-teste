import json, subprocess, os, sys
def get(u,p): subprocess.run(['curl','-sfL','-A','Mozilla/5.0','-o',p,u],check=True)
for m in sys.argv[1:]:
    d=json.loads(subprocess.run(['curl','-sf','-A','Mozilla/5.0','https://api.polyhaven.com/files/'+m],capture_output=True,check=True).stdout)
    g=d['gltf']['1k']['gltf']; base=os.path.join('ph',m); os.makedirs(base,exist_ok=True)
    get(g['url'], os.path.join(base,os.path.basename(g['url'])))
    for rel,info in g['include'].items():
        p=os.path.join(base,rel); os.makedirs(os.path.dirname(p),exist_ok=True); get(info['url'],p)
    print('ok',m)
