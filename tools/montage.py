import sys
from PIL import Image
out=sys.argv[1];ims=[Image.open(p).convert('RGB') for p in sys.argv[2:]]
w=sum(i.width for i in ims);h=max(i.height for i in ims);m=Image.new('RGB',(w,h))
x=0
for i in ims: m.paste(i,(x,0)); x+=i.width
m.save(out,quality=85)
