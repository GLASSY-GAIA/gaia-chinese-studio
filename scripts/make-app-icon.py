"""Gaia Studio app icon: a 16×16 pixel cat with a sprout, exported crisp (nearest-neighbour) at every size.

usage: python3 scripts/make-app-icon.py [public] [zh|ja|ko]
Writes public/icon.svg, icon-{16,32,64,192,512}.png, apple-icon.png, src/app/favicon.ico and the
browser extension's extension/icon{16,48,128}.png. The edition defaults to the repository's own
(src/config/appEdition.ts); the badge (p) and collar/ear accents (r) are its mascot colours
(src/config/editions.ts), read through scripts/edition.mjs so there is one source of truth."""
from PIL import Image
import json, os, subprocess, sys
HERE=os.path.dirname(os.path.abspath(__file__))
env=dict(os.environ)
if len(sys.argv)>2: env['NEXT_PUBLIC_GAIA_EDITION']=sys.argv[2]
ED=json.loads(subprocess.check_output(['node',os.path.join(HERE,'edition.mjs')],env=env))
hexrgb=lambda h:(int(h[1:3],16),int(h[3:5],16),int(h[5:7],16))
SOFT,STRONG,TITLE=hexrgb(ED['mascot']['light']),hexrgb(ED['mascot']['dark']),ED['appName']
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
out=sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE,'..','public')
for name,s in [('icon-16.png',1),('icon-32.png',2),('icon-64.png',4),('icon-192.png',12),('icon-512.png',32)]:
    img(s).save(f'{out}/{name}')
# apple 180: 11px per pixel = 176, pad to 180 on blush
a=Image.new('RGBA',(180,180),P['p']+(255,)); a.paste(img(11),(2,2)); a.save(f'{out}/apple-icon.png')
rects=[]
for y,row in enumerate(G):
    for x,ch in enumerate(row):
        if P[ch]: rects.append(f'<rect x="{x}" y="{y}" width="1" height="1" fill="#%02X%02X%02X"/>'%P[ch])
open(f'{out}/icon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><title>'+TITLE+'</title>'+''.join(rects)+'</svg>\n')
# ico with exact 16/32/48 frames (no resampling)
ico=os.path.join(out,'..','src','app','favicon.ico') if os.path.basename(os.path.normpath(out))=='public' else os.path.join(out,'favicon.ico')
img(3).save(ico,sizes=[(16,16),(32,32),(48,48)],append_images=[img(1),img(2)])
# browser extension (packed by scripts/pack-extension.mjs)
ext=os.path.join(HERE,'..','extension')
if os.path.basename(os.path.normpath(out))=='public' and os.path.isdir(ext):
    for size,s_ in [(16,1),(48,3),(128,8)]: img(s_).save(os.path.join(ext,f'icon{size}.png'))
