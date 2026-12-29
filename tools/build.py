"""Builds the pages. Run after editing: python3 tools/build.py. Raise V when css or js change."""
import os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=4; SITE='https://isomotors.vercel.app/'
e=lambda s:html.escape(s,quote=True)
def T(tag,en,ar,cls='',x=''): return f'<{tag}{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}{" "+x if x else ""} data-en="{e(en)}" data-ar="{e(ar)}">{html.escape(en)}</{tag}>'
S=lambda en,ar:T('span',en,ar)
WM='<span class="wm" dir="ltr"><b>ISO</b> MOTORS</span>'
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300a.5.500 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .1-1.200c0-.1-.2-.2-.5-.3z"/></svg>'
BTN=lambda en,ar,h,c='',x='':f'<a class="btn {c}" href="{h}" {x}>{S(en,ar)}</a>'
BIKE=lambda R,c='',x='':f'<div class="bike {c}" {x}><img src="{R}img/bike.webp" width="1074" height="1236" alt="Black NMAX at Iso Motors"><i class="vy"></i></div>'
NAV=[('showroom','Showroom','المعرض'),('services','Services','الخدمات'),('book','Book','احجز')]
def page(path,title,desc,body,cur='',noindex=False,cls=''):
    R='../' if '/' in path else ''
    if path=='404.html': R='/'
    n=''.join(f'<a href="{R}{k}/"{" aria-current=page" if k==cur else ""}>{S(a,b)}</a>' for k,a,b in NAV)
    out=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" data-r="{R}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{SITE}{path.replace("index.html","")}">'}
<meta name="theme-color" content="#0c0d0f">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}img/og.jpg?v={V}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{R}img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="{R}fonts/saira.woff2" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('iso-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}var c=localStorage.getItem('iso-vinyl');if(/^#[0-9a-f]{{6}}$/.test(c))h.style.setProperty('--v',c);if(sessionStorage.getItem('iso-roll')){{h.classList.add('rolled');sessionStorage.removeItem('iso-roll')}}}}catch(e){{}}}})(document.documentElement);window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}}</script>
</head>
<body class="{cls}">
<a class="skip" href="#main">{S('Skip to the page','روح عالصفحة')}</a>
<header class="hd"><div class="wrap"><a class="lg" href="{R or './'}" aria-label="Iso Motors">{WM}</a><nav class="nv" id="nv">{n}</nav><button type="button" class="lang" id="lang" aria-label="العربية">عربي</button><button type="button" class="mn" id="mn" aria-expanded="false" aria-controls="nv"><i></i><i></i><span class="vh">{S('Menu','القائمة')}</span></button></div></header>
<p class="nt" id="nt" hidden></p>
<main id="main">{body}</main>
<footer class="ft"><div class="wrap"><a class="lg" href="{R or './'}" aria-label="Iso Motors">{WM}</a>
<div class="fl"><a href="{R}showroom/">{S('Showroom','المعرض')}</a><a href="{R}services/">{S('Services','الخدمات')}</a><a href="{R}book/">{S('Book','احجز')}</a><a data-tt target="_blank" rel="noopener" href="https://www.tiktok.com/@iso_motors">TikTok</a><a data-map target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Sandwich+w+Noss+Hamra+Beirut">{S('Directions','كيف بوصل')}</a><a data-tel href="tel:+96176609205"><bdi>76 609 205</bdi></a></div>
<p><span data-addr>Hamra, Beirut, near Sandwich w Noss</span>. <a href="https://yalawebsite.com" target="_blank" rel="noopener">{S('Website by Yalla Website','الموقع من يلا ويبسايت')}</a></p></div></footer>
<a class="wa" id="wa" data-wa target="_blank" rel="noopener" href="https://wa.me/96176609205">{WA}<span class="vh">WhatsApp</span></a>
<div class="roll" id="roll" aria-hidden="true"></div>
<script src="{R}js/data.js?v={V}"></script>
<script src="{R}js/app.js?v={V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(path) or '.',exist_ok=True); open(path,'w').write(out)

MAP='https://www.google.com/maps/search/?api=1&query=Sandwich+w+Noss+Hamra+Beirut'
home=f'''<section class="hero"><div class="ht">
<h1>{S('New vinyl on your bike, in the colour you pick.','فينيل جديد لموتوسيكلك، باللون يلي بتنقّيه.')}</h1>
<p>{S('Vinyl, paint, mechanic, oil and accessories at Iso Motors in Hamra, near Sandwich w Noss.','فينيل، بويا، ميكانيك، زيت واكسسوارات عند Iso Motors بالحمرا، حد Sandwich w Noss.')}</p>
<div class="pk"><p id="pkl">{S('Try it on this NMAX','جرّبها عهالـ NMAX')}: <b id="pkn"></b></p><div class="sw" id="sw" role="radiogroup" aria-labelledby="pkl"></div></div>
<div class="cta">{BTN('Book this colour','احجز هاللون','book/?service=vinyl','big')}{BTN('See the showroom','شوف المعرض','showroom/','line big')}</div></div>
{BIKE('','hb')}</section>

<section class="out"><div class="wrap"><div class="oh rv">{T('h2','Out of the shop','طلعوا من عنّا')}<a class="tx" href="showroom/">{S('Open the showroom','افتح المعرض')}</a></div><div class="og" id="og"></div>
<div class="mods rv" id="mods" aria-label="Bike models"></div></div></section>

<section class="wk"><div class="wp"><img src="img/v/pink.webp" width="1100" height="1266" loading="lazy" alt="Working on a scooter with pink vinyl graphics in the shop"></div>
<div class="wl"><div class="rv">{T('h2','One shop for the whole bike','محل واحد للموتوسيكل كلّو')}</div><ul id="svl"></ul></div></section>

<section class="tk"><div class="wrap"><img class="rv" src="img/iso.webp" width="520" height="520" loading="lazy" alt="Working on a yellow motorcycle under the Iso Motors sign">
<div class="rv">{T('h2','17.5K people already watch the work on TikTok.','17.5 ألف شخص عم يتابعوا الشغل عالتيك توك.')}<p>{S('Every bike in the showroom comes from there.','كل موتوسيكل بالمعرض من هونيك.')}</p>{BTN('Watch @iso_motors','تفرّج على @iso_motors','https://www.tiktok.com/@iso_motors','red','data-tt target="_blank" rel="noopener"')}</div></div></section>

<section class="vs"><div class="wrap rv">{T('h2','In Hamra, near Sandwich w Noss.','بالحمرا، حد Sandwich w Noss.')}<p id="hrs" hidden></p>
<div class="cta">{BTN('Book your bike','احجز لموتوسيكلك','book/','big')}{BTN('Get directions','كيف بوصل',MAP,'line big','data-map target="_blank" rel="noopener"')}<a class="btn line big" data-tel href="tel:+96176609205"><span><bdi>76 609 205</bdi></span></a></div></div></section>'''
page('index.html','Iso Motors, motorcycle vinyl, paint and mechanic in Hamra, Beirut','Vinyl, paint, mechanic, oil change and accessories for NMAX, XMAX, TMAX, AEROX, GR150 and more. In Hamra, Beirut, near Sandwich w Noss. Try a vinyl colour and book online.',home,cls='home')

show=f'''<section class="sh"><aside><h1 data-en="Showroom" data-ar="المعرض">Showroom</h1><p>{S('Find your bike and see what we did to it.','لاقي موتوسيكلك وشوف شو عملنالو.')}</p><div class="pl" id="pl" role="tablist" aria-label="Bike models"></div></aside><div class="gr" id="gr" role="tabpanel" aria-live="polite"></div></section>'''
page('showroom/index.html','Showroom, NMAX, TMAX, XMAX, AEROX and more, Iso Motors Beirut','Bikes finished at Iso Motors in Hamra, sorted by model: GR150, NMAX, XMAX, HAOJUE, SWEET, TMAX, AEROX and LEXI.',show,cur='showroom',cls='show')

serv=f'''<section class="sv"><div class="wrap">{T('h1','What does your bike need?','شو بدّو موتوسيكلك؟')}<div id="svf"></div></div></section>'''
page('services/index.html','Services, vinyl, paint, mechanic and oil change, Iso Motors Beirut','Vinyl, mechanic, oil change, paint and accessories for scooters and motorcycles in Hamra, Beirut. Book online, confirmed on WhatsApp.',serv,cur='services',cls='serv')

book=f'''<form class="bk" id="bk" novalidate><div class="bf"><h1 data-en="Book your bike in" data-ar="احجز لموتوسيكلك">Book your bike in</h1>
<fieldset><legend>{S('Which bike?','أي موتوسيكل؟')}</legend><div class="ch" id="bm"></div><label class="fd" id="ob" hidden>{S('Write the model','اكتب الموديل')}<input name="other" maxlength="40"></label></fieldset>
<fieldset><legend>{S('What do you need?','شو بدّك تعمل؟')} <small>{S('Pick more than one if you want.','فيك تنقّي أكتر من شي.')}</small></legend><div class="ch" id="bs"></div>
<div class="bc" id="bc" hidden><div><p>{S('Vinyl colour','لون الفينيل')}: <b id="pkn"></b></p><div class="sw sm" id="sw" role="radiogroup" aria-label="Vinyl colour"></div></div>{BIKE('../','mini')}</div></fieldset>
<fieldset><legend>{S('Which day?','أي نهار؟')}</legend><div class="ch dy" id="bd"></div></fieldset>
<fieldset><legend>{S('What time?','أي وقت؟')}</legend><div class="ch" id="bt"></div></fieldset>
<div class="g2"><label class="fd">{S('Name','الاسم')}<input name="n" autocomplete="name" maxlength="60"></label><label class="fd">{S('Phone','الرقم')}<input name="p" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="20"></label></div>
<label class="fd">{S('Anything we should know? (optional)','شي لازم نعرفو؟ (إذا في)')}<textarea name="o" rows="2" maxlength="300"></textarea></label></div>
<aside class="jc"><div>{T('h2','Your booking','حجزك')}<dl id="jd"></dl><p class="er" id="er" role="alert"></p><button class="btn big red full">{WA}{S('Send booking on WhatsApp','ابعت الحجز عالواتساب')}</button><p class="fn">{S('We confirm the exact time and the price on WhatsApp.','منأكّدلك الوقت والسعر عالواتساب.')}</p></div></aside></form>'''
page('book/index.html','Book your bike in, Iso Motors Beirut','Pick your bike, the service and the day. Iso Motors in Hamra confirms the time on WhatsApp.',book,cur='book',cls='book')
page('404.html','Page not found, Iso Motors','This page does not exist.',f'''<div class="wrap nf">{T('h1','Wrong turn.','ضيّعت الطريق.')}<p>{S('This page is not here.','هالصفحة مش موجودة.')}</p>{BTN('Back to the shop','رجاع عالمحل','/','big')}</div>''',noindex=True)
open('robots.txt','w').write('User-agent: *\nDisallow: /admin/\n'); open('vercel.json','w').write('{"trailingSlash":true}\n')
print('built v',V)
