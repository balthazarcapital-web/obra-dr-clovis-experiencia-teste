import json, subprocess, os, sys
def get(u,p): subprocess.run(['curl','-sfL','-A','Mozilla/5.0','-o',p,u],check=True)
os.makedirs('tex',exist_ok=True)
for m in sys.argv[1:]:
    d=json.loads(subprocess.run(['curl','-sf','-A','Mozilla/5.0','https://api.polyhaven.com/files/'+m],capture_output=True,check=True).stdout)
    for key,short in [('Diffuse','diff'),('nor_gl','nor'),('Rough','rough')]:
        if key in d:
            get(d[key]['1k']['jpg']['url'], f'tex/{m}_{short}.jpg')
    print('ok',m,[k for k in d.keys()][:12])
