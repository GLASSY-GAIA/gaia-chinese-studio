"""Gaia Studio app icon: a 16×16 pixel cat with a sprout, exported crisp at every size.

usage: python3 scripts/make-app-icon.py public [zh|ja|ko]
The badge (p) and collar/ear accents (r) follow the edition palette (src/config/editions.ts)."""
from PIL import Image
import sys
EDITION=sys.argv[2] if len(sys.argv)>2 else 'zh'
ACCENTS={'zh':((0xFF,0xC1,0x93),(0xFF,0x37,0x37),'Gaia Chinese Studio'),'ja':((0xFF,0xBE,0xFB),(0x8C,0x56,0xD4),'Gaia Japanese Studio'),'ko':((0xF5,0xD5,0xDD),(0xB8,0x5A,0x74),'Gaia Korean Studio')}
SOFT,STRONG,TITLE=ACCENTS[EDITION]
P={'k':(0x37,0x34,0x3A),'p':SOFT,'w':(0xFF,0xFD,0xF9),'c':(0xFF,0xF3,0xE6),'g':(0x8F,0xB9,0x89),'d':(0x5E,0x8F,0x5A),'r':STRONG,'.':None}
G=[
"kkkkkkkkkkkkkkkk",
"kppppggppggppppk",
"kpppgggddgggpppk",
"kppppgpddpgppppk",
"kpkppppddppppkpk",
"kpkkpppddpppkkpk",
"kpkrkkkkkkkkrkpk",
"kpkwwwwwwwwwwkpk",
"kpkwkkwwwwkkwkpk",
"kpkwkkwwwwkkwkpk",
"kpkrwwwkkwwwrkpk",
"kpkwwwkwwkwwwkpk",
"kppkwwwwwwwwkppk",
"kpppkkkkkkkkpppk",
"kppppppppppppppk",
"kkkkkkkkkkkkkkkk",
]
assert all(len(r)==16 for r in G) and len(G)==16
def img(scale):
    im=Image.new('RGBA',(16*scale,16*scale),(0,0,0,0))
    px=im.load()
    for y,row in enumerate(G):
        for x,ch in enumerate(row):
            c=P[ch]
            if c is None: continue
            for dy in range(scale):
                for dx in range(scale): px[x*scale+dx,y*scale+dy]=c+(255,)
    return im
import sys
out=sys.argv[1] if len(sys.argv) > 1 else "public"  # usage: python3 scripts/make-app-icon.py public
for name,s in [('icon-16.png',1),('icon-32.png',2),('icon-64.png',4),('icon-192.png',12),('icon-512.png',32)]:
    img(s).save(f'{out}/{name}')
# apple 180: 11px per pixel = 176, pad to 180 on blush
a=Image.new('RGBA',(180,180),P['p']+(255,)); a.paste(img(11),(2,2)); a.save(f'{out}/apple-icon.png')
rects=[]
for y,row in enumerate(G):
    for x,ch in enumerate(row):
        if P[ch]: rects.append(f'<rect x="{x}" y="{y}" width="1" height="1" fill="#%02X%02X%02X"/>'%P[ch])
open(f'{out}/icon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><title>'+TITLE+'</title>'+''.join(rects)+'</svg>\n')
# ico with 16/32/48
img(2).save(f'{out}/../src/app/favicon.ico' if out.rstrip('/').endswith('public') else f'{out}/favicon.ico',sizes=[(16,16),(32,32),(48,48)])
