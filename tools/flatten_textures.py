"""Smooth the character textures inside the GLB files (run once, by Claude, outside the game build).

Tripo's painted textures carry watercolor grain and baked-in shine. Under the game's
lighting that reads as metal. This keeps color edges (mean shift + bilateral filter),
lifts saturation x1.25, softens highlights and lifts shadows, then repacks each GLB.

Usage: python tools/flatten_textures.py assets   (needs opencv-python, numpy)
The original GLBs are in git history (commit 37c0ffa).
"""
import json, struct, sys, glob, cv2, numpy as np, os
def flatten(img):
    ms=cv2.pyrMeanShiftFiltering(img,sp=10,sr=28,maxLevel=1)
    ms=cv2.bilateralFilter(ms,7,30,7)
    hsv=cv2.cvtColor(ms,cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[...,1]=np.clip(hsv[...,1]*1.25,0,255)
    v=hsv[...,2]/255.; hsv[...,2]=np.clip((0.10+0.85*v**0.9)*255,0,255)
    return cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2BGR)
for p in sorted(glob.glob(sys.argv[1]+'/*.glb')):
    b=open(p,'rb').read(); jl=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+jl]); bin_=b[20+jl+8:]
    imgviews={im['bufferView']:im.get('mimeType','image/png') for im in J.get('images',[]) if 'bufferView' in im}
    out=bytearray()
    for i,bv in enumerate(J['bufferViews']):
        data=bin_[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']]
        if i in imgviews:
            img=cv2.imdecode(np.frombuffer(data,np.uint8),cv2.IMREAD_COLOR)
            if img is not None and img.shape[0]>=256:
                ext={'image/webp':'.webp','image/jpeg':'.jpg','image/png':'.png'}[imgviews[i]]
                data=cv2.imencode(ext,flatten(img),[cv2.IMWRITE_WEBP_QUALITY,90] if ext=='.webp' else [cv2.IMWRITE_JPEG_QUALITY,90] if ext=='.jpg' else [])[1].tobytes()
        while len(out)%4: out.append(0)
        bv['byteOffset']=len(out); bv['byteLength']=len(data); out+=data
    while len(out)%4: out.append(0)
    J['buffers'][0]['byteLength']=len(out)
    js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
    glb=b'glTF'+struct.pack('<II',2,12+8+len(js)+8+len(out))+struct.pack('<I',len(js))+b'JSON'+js+struct.pack('<I',len(out))+b'BIN\x00'+bytes(out)
    open(p,'wb').write(glb); print(os.path.basename(p),len(b),'->',len(glb))
