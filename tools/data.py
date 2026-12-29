"""Starting content. python3 tools/data.py writes js/data.js. The live copy is edited in /admin.
A showroom entry with tt (a TikTok video number) plays the video, without it the photo is shown."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
B=lambda en,ar:dict(en=en,ar=ar)
M=[dict(id='nmax-pink',model='NMAX',title=B('Black NMAX, pink vinyl and wheel stripes','NMAX سودا، فينيل زهر وخطوط عالجنط'),tt='',vid='img/v/nmax-pink.mp4',loop='img/v/nmax-pink-loop.mp4',img='img/v/nmax-pink.webp'),
dict(id='nmax-yellow',model='NMAX',title=B('Black NMAX, yellow and white stripes','NMAX سودا مع خطوط صفرا وبيضا'),tt='',img='img/v/nmax-yellow.webp'),
dict(id='tmax-grey',model='TMAX',title=B('TMAX in grey','TMAX رمادي'),tt='',img='img/v/tmax.webp'),
dict(id='pink',model='GR150',title=B('White GR, pink graphics','GR أبيض مع رسومات زهر'),tt='',img='img/v/pink.webp'),
dict(id='nmax-orange',model='NMAX',title=B('Black NMAX, orange vinyl','NMAX سودا مع فينيل برتقالي'),tt='',img='img/v/nmax-orange.webp')]
for m in M: m['hidden']=False
C=dict(models=['GR150','NMAX','XMAX','HAOJUE','SWEET','TMAX','AEROX','LEXI','MORE'],services=[
dict(id='vinyl',name=B('Vinyl','فينيل'),desc=B('Stripes, your name, or a whole new colour.','خطوط، اسمك، أو لون جديد كامل.'),price=''),
dict(id='mechanic',name=B('Mechanic','ميكانيك'),desc=B('Something sounds or feels wrong? Bring it in and we find it.','في صوت أو شي مش مزبوط؟ جيبها ومنلاقي المشكلة.'),price=''),
dict(id='oil',name=B('Oil change','غيار زيت'),desc=B('Tell us your bike and we have the oil ready.','خبّرنا شو موتوسيكلك ومنجهّزلك الزيت.'),price=''),
dict(id='paint',name=B('Paint','بويا'),desc=B('Scratched or tired panels, painted again.','قطع مجرّحة أو باهتة، منرجع ندهنها.'),price=''),
dict(id='accessories',name=B('Accessories','اكسسوارات'),desc=B('Send us what you want on it and we fit it.','بعتلنا شو بدّك تركّب ومنركّبو.'),price='')])
I=dict(wa='96176609205',phone='76 609 205',tiktok='iso_motors',insta='',addr=B('Hamra, Beirut, near Sandwich w Noss','الحمرا، بيروت، حد Sandwich w Noss'),map='https://www.google.com/maps/search/?api=1&query=Sandwich+w+Noss+Hamra+Beirut',hours=B('',''),note=B('',''))
open('js/data.js','w').write('/* Iso Motors: starting content. The live copy is edited in /admin. */\nwindow.ISO='+json.dumps(dict(menu=M,cats=C,info=I),ensure_ascii=False,indent=0)+';\n')
