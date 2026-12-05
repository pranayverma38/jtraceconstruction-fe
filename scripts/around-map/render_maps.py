import json, math
from PIL import Image, ImageDraw, ImageFont
LAT0, LON0 = 32.8256339, -96.6959819
KX = 111.32*math.cos(math.radians(LAT0)); KY = 111.32
WATER=(223,230,241,255)
water=json.load(open('water2.json'))['elements']
roads=json.load(open('roads2.json'))['elements']+[e for e in json.load(open('roads.json'))['elements'] if e['tags'].get('highway') in ('residential','unclassified')]
def render(cx, cy, wkm, W, H, ss, wid, out, labels=False):
    """cx,cy = view centre in km east/north of the site; wkm = view width in km."""
    N=(W*ss,H*ss); hkm=wkm*H/W
    def px(lat,lon):
        x=(((lon-LON0)*KX-cx)/wkm+.5)*N[0]; y=(.5-((lat-LAT0)*KY-cy)/hkm)*N[1]; return (x,y)
    def pts(g): return [px(p['lat'],p['lon']) for p in g]
    img=Image.new('RGBA',N,(0,0,0,0)); d=ImageDraw.Draw(img)
    for e in water:
        t=e.get('tags',{})
        if t.get('natural')=='water':
            if e['type']=='way' and len(e.get('geometry',[]))>2: d.polygon(pts(e['geometry']),fill=WATER)
            elif e['type']=='relation':
                for m in e.get('members',[]):
                    if m.get('role')=='outer' and m.get('geometry'): d.polygon(pts(m['geometry']),fill=WATER)
                for m in e.get('members',[]):
                    if m.get('role')=='inner' and m.get('geometry'): d.polygon(pts(m['geometry']),fill=(0,0,0,0))
    for e in water:
        t=e.get('tags',{})
        if e['type']=='way' and t.get('waterway') and len(e['geometry'])>1:
            d.line(pts(e['geometry']),fill=WATER,width=int(wid['river'] if t['waterway']=='river' else wid['stream']*ss),joint='curve')
    ST={'residential':((206,206,202,255),'res'),'unclassified':((206,206,202,255),'res'),'tertiary':((176,176,170,255),'ter'),
        'secondary':((158,158,150,255),'sec'),'secondary_link':((158,158,150,255),'ter'),'primary':((147,147,137,255),'pri'),'primary_link':((147,147,137,255),'sec'),
        'trunk':((140,140,132,255),'mot'),'trunk_link':((140,140,132,255),'sec'),'motorway':((133,133,126,255),'mot'),'motorway_link':((133,133,126,255),'sec')}
    for cls in ['residential','unclassified','tertiary','secondary','secondary_link','primary','primary_link','trunk','trunk_link','motorway','motorway_link']:
        col,k=ST[cls]
        for e in roads:
            if e['tags'].get('highway')==cls and len(e['geometry'])>1:
                d.line(pts(e['geometry']),fill=col,width=max(1,round(wid[k]*ss)),joint='curve')
    img=img.resize((W,H),Image.LANCZOS)
    if labels:
        font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',11); lc=(147,146,139,255)
        def put(text,x,y,ang,fill=lc,fnt=font,sp=1.2):
            w=sum(fnt.getlength(c)+sp for c in text); h=16
            tmp=Image.new('RGBA',(int(w)+4,h),(0,0,0,0)); td=ImageDraw.Draw(tmp); xx=2
            for c in text: td.text((xx,1),c,font=fnt,fill=fill); xx+=fnt.getlength(c)+sp
            tmp=tmp.rotate(ang,expand=True,resample=Image.BICUBIC); img.alpha_composite(tmp,(int(x-tmp.width/2),int(y-tmp.height/2)))
        def pp(g): return [(((p['lon']-LON0)*KX-cx)/wkm+.5)*W for p in g],[(.5-((p['lat']-LAT0)*KY-cy)/hkm)*H for p in g]
        for name,short in [('North Buckner Boulevard','Buckner Blvd'),('Garland Road','Garland Rd'),('Ferguson Road','Ferguson Rd')]:
            best=None
            for e in roads:
                if e['tags'].get('name')!=name: continue
                xs,ys=pp(e['geometry'])
                vis=[i for i in range(len(xs)) if 40<xs[i]<W-40 and 40<ys[i]<H-40]
                if len(vis)>=4 and (best is None or len(vis)>len(best[0])): best=(vis,xs,ys)
            if best:
                vis,xs,ys=best; i0,i1=vis[len(vis)//2-1],vis[len(vis)//2+1]
                ang=-math.degrees(math.atan2(ys[i1]-ys[i0],xs[i1]-xs[i0]));
                if ang>90: ang-=180
                if ang<-90: ang+=180
                put(short,xs[vis[len(vis)//2]],ys[vis[len(vis)//2]],ang)
        put('White Rock Lake',W*(((-2.5)-cx)/wkm+.5),H*(.5-((1.5)-cy)/hkm),-60,fill=(122,142,176,255))
    img.save(out,quality=90,method=6) if out.endswith('webp') else img.save(out)
    return img
# 3D texture: 11.2 km square, site at the centre
render(0,0,11.2,4096,4096,2,{'river':14,'stream':6,'mot':9,'pri':7,'sec':6,'ter':4,'res':2},'mapc.webp')
# flat tablet/mobile map, 768x508 covering 9 km
render(-2.0,-0.3,9.0,768,508,3,{'river':2,'stream':1.1,'mot':1.7,'pri':1.5,'sec':1.2,'ter':0.9,'res':0.6},'map-t.webp',labels=True)
print('done')
