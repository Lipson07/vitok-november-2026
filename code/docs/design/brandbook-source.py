#!/usr/bin/env python3
"""Build the Russian Vitok brand guide: python brandbook-source.py."""
from pathlib import Path
from math import asin, degrees, sqrt
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

OUT=Path(__file__).resolve().parent/'brandbook.pdf'
fonts=Path('/usr/share/fonts/truetype')
for n,f in [('R',fonts/'liberation/LiberationSans-Regular.ttf'),('B',fonts/'liberation/LiberationSans-Bold.ttf'),('M',fonts/'dejavu/DejaVuSansMono.ttf')]:
    pdfmetrics.registerFont(TTFont(n,str(f)))
W,H=960,600
paper='#F3EFE6'; ink='#202320'; muted='#5D6257'; orange='#A8432E'; green='#DBE5A4'; line='#D6CFC1'; olive='#242822'; white='#FFFDF6'; sub='#BFC4AD'
c=canvas.Canvas(str(OUT),pagesize=(W,H),pageCompression=1)
c.setTitle('Виток — брендбук и интерфейсные правила')
c.setSubject('Визуальная система медиаплеера «Виток»')
c.setAuthor('Виток')

def rect(x,y,w,h,fill,stroke=None,lw=1,r=0):
    c.setFillColor(HexColor(fill)); c.setStrokeColor(HexColor(stroke or fill));c.setLineWidth(lw)
    (c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=bool(stroke)) if r else c.rect(x,H-y-h,w,h,fill=1,stroke=bool(stroke)))
def rule(x,y,x2,y2,color=line,width=1):
    c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.line(x,H-y,x2,H-y2)
def txt(t,x,y,size=16,color=ink,font='R',align='left'):
    c.setFont(font,size);c.setFillColor(HexColor(color));fn={'left':c.drawString,'right':c.drawRightString,'center':c.drawCentredString}[align];fn(x,H-y,t)
def block(t,x,y,maxw,size=15,color=ink,font='R',le=None):
    line_='';le=le or size*1.42
    for word in t.split():
        n=(line_+' '+word).strip()
        if pdfmetrics.stringWidth(n,font,size)>maxw and line_:
            txt(line_,x,y,size,color,font);y+=le;line_=word
        else:line_=n
    if line_:txt(line_,x,y,size,color,font)
    return y+le
def label(t,x,y,color=muted):txt(t,x,y,11,color,'M')
def dot(cx,cy,r,fill):
    c.setFillColor(HexColor(fill));c.circle(cx,H-cy,r,fill=1,stroke=0)
def arc(cx,cy,r,a,b,color,lw):
    c.setLineCap(1);c.setStrokeColor(HexColor(color));c.setLineWidth(lw);c.arc(cx-r,H-cy-r,cx+r,H-cy+r,startAng=a,extent=b-a)
def mark(x,y,s,col):
    q=s/24
    for end,dy,rr in [(20.5,6.2,10.4),(17.5,3.8,6.6),(14.5,1.6,2.8)]:
        cx=end-sqrt(rr*rr-dy*dy); angle=degrees(asin(dy/rr))
        arc(x+cx*q,y+12*q,rr*q,angle,360-angle,col,1.7*q)
def logo(x,y,s,col):
    mark(x,y,s,col)
    tx=x+s*1.15; size=s*.72; base=y+s*.77
    txt('Виток',tx,base,size,col,'B')
    dot(tx+pdfmetrics.stringWidth('Виток','B',size)+s*.08,base-s*.055,s*.05,green if col==paper else orange)
def bg(fill=paper):rect(0,0,W,H,fill)
def header(ch,title,desc):
    bg();label('ВИТОК / БРЕНДБУК',42,39);label(ch,704,39)
    rule(42,54,918,54);txt(title,42,111,43,ink,'B');block(desc,44,143,850,15,muted)
def foot(n,detail='',dark=False):
    col=sub if dark else muted
    rule(42,549,918,549,'#69705F' if dark else line)
    label('ВИТОК / СИСТЕМА АЙДЕНТИКИ',42,573,col)
    if detail:label(detail,490,573,col)
    txt(f'{n:02d} / 06',918,573,11,col,'M','right');c.showPage()
def clip(x,y,w,h):
    p=c.beginPath();p.rect(x,H-y-h,w,h);c.clipPath(p,stroke=0,fill=0)
def cover(x,y,w,h,variant='field'):
    c.saveState();clip(x,y,w,h)
    if variant=='field':
        rect(x,y,w,h,green)
        cx=x+w*.73;cy=y+h*.57
        for i in range(10):arc(cx,cy,min(w,h)*(.23+i*.055),12+i*8,314+i*8,ink,1.4 if w>=150 else .7)
        dot(cx,cy,min(w,h)*.105,orange)
        if w>145:
            label('ВИДЕО / 01',x+w*.06,y+h*.18)
            ts=min(w*.105,h*.196); by=y+h*.61
            txt('Поле',x+w*.06,by,ts,ink,'B');txt('цвета',x+w*.06,by+ts*1.01,ts,ink,'B')
    elif variant=='signal':
        rect(x,y,w,h,orange)
        for i in range(11):rule(x-w*.7+i*w*.13,y+h*.88,x+w*.17+i*w*.13,y+h*.06,paper,1.2 if w>100 else .6)
        dot(x+w*.70,y+h*.63,h*.22,olive);dot(x+w*.70,y+h*.63,h*.05,paper)
        if w>145:label('АУДИО / 02',x+w*.06,y+h*.16,paper)
    else:
        rect(x,y,w,h,olive)
        for i in range(12):
            rr=h*(.15+.056*i);arc(x+w*.57,y+h*.63,rr,17+i*7,182+i*8,green,1.2 if w>100 else .7)
        if w>145:label('АУДИО / 03',x+w*.06,y+h*.16,green)
    c.restoreState()
def play(cx,cy,r=12,bg=ink,fg=paper):
    dot(cx,cy,r,bg);c.setFillColor(HexColor(fg));p=c.beginPath();p.moveTo(cx-2.4,H-(cy-4));p.lineTo(cx+4.2,H-cy);p.lineTo(cx-2.4,H-(cy+4));p.close();c.drawPath(p,fill=1,stroke=0)
def annotation(i,title,body,x,y,w=255):
    label(i,x,y,orange);txt(title,x+33,y,18,ink,'B');block(body,x+33,y+23,w-33,13,muted)
def inset(i,title,body,x,y,w=259):
    rule(x,y,x+w,y);txt(i,x,y+24,10,orange,'M');txt(title,x+27,y+25,15,ink,'B');block(body,x,y+48,w,13,muted)

# 01 / brand proposition
bg(olive)
label('ВИТОК / РУКОВОДСТВО ПО СТИЛЮ',42,39,sub);label('ВЕРСИЯ 1.0  /  2026',704,39,sub)
rule(42,54,918,54,'#69705F')
rect(495,86,423,428,green)
c.saveState();clip(495,86,423,428)
for k in range(13):
    arc(762,322,65+k*17,-33+k*7,254+k*7,ink,2.5 if k in (0,3,7,12) else 1.4)
dot(762,322,31,orange);dot(762,322,7,green)
rule(509,118,540,118,ink);rule(524.5,102,524.5,134,ink)
rect(507,475,170,28,green);label('33⅓ / ФОРМА ДВИЖЕНИЯ',516,494)
c.restoreState()
logo(40,116,115,paper)
txt('Брендбук',48,330,59,paper,'B')
block('Визуальная система для браузерного плеера музыки и видео.',48,383,414,23,green,'R',29)
block('Каталог легко читать, записи приятно рассматривать, управление всегда на виду.',49,466,359,15,sub)
foot(1,'АЙДЕНТИКА  /  ИНТЕРФЕЙС',True)

# 02 / mark
header('01 / ИДЕНТИКА','Знак и название','Название отсылает к витку дорожки на пластинке. Разрывы в кольцах задают движение и сохраняют силуэт в маленьком размере.')
rect(42,178,545,195,white,stroke=line)
logo(82,220,101,ink)
rule(61,202,455,202,line);rule(61,332,455,332,line)
rule(61,202,61,332,line);rule(455,202,455,332,line)
label('ЗНАК И СЛОВО',82,351)
rect(603,178,315,195,olive);logo(631,224,76,paper);label('ИНВЕРСИЯ',631,351,sub)
inset('01','Охранное поле','Вокруг знака и слова оставляйте не менее четверти высоты знака. Не ставьте его вплотную к тексту.',42,399,270)
inset('02','Минимальный размер','Знак без текста: от 24 px. Полная подпись: от 96 px по ширине. Для favicon используйте знак.',337,399,270)
inset('03','Что нельзя менять','Не растягивать и не наклонять знак. Не добавлять тени и градиенты. На насыщенной обложке используйте плашку.',632,399,286)
foot(2,'ЗНАК  /  СЛОВО  /  ИНВЕРСИЯ')

# 03 / palette and type
def luminance(h):
    r=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    r=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in r]
    return sum(v*w for v,w in zip(r,[.2126,.7152,.0722]))
def ratio(a,b):
    x,y=sorted((luminance(a),luminance(b)),reverse=True);return f'{(x+.05)/(y+.05):.1f}'.replace('.',',')+':1'
header('02 / ОСНОВЫ','Цвет, шрифт и ритм','Тёплый фон напоминает бумажный конверт. Терракотовый отмечает выбранное действие, а светлый зелёный выделяет обложки и отдельные состояния.')
sw=[(paper,'Бумага','Фон',ink),(ink,'Чернила','Текст',paper),(olive,'Олива','Навигация',paper),(orange,'Терракота','Акцент',white),(green,'Лайм','Обложки',ink),(muted,'Серо-оливковый','Подписи',white),(line,'Линия','Разделители',ink)]
for i,(col,nm,purp,t) in enumerate(sw):
    x=42+i*126
    rect(x,177,120,94,col,line if i in (0,6) else None)
    txt(col,x+10,202,10,t,'M')
    txt(nm,x+10,237,13,t,'B');txt(purp,x+10,255,11,t)
rule(42,298,918,298)
label('ШКАЛА ДЛЯ ИНТЕРФЕЙСА',42,321)
txt('Коллекция',42,370,46,ink,'B')
txt('Крупный заголовок / 42–48 px',45,395,13,muted)
txt('Мягкая волна',43,432,25,ink,'B')
txt('Подзаголовок / 20–24 px',45,456,13,muted)
txt('Inter в макете. Arial / system-ui в вебе.',45,495,14,ink)
label('КОНТРАСТ ТЕКСТА',541,321)
for i,(a,b,caption) in enumerate([(ink,paper,'Чернила на бумаге'),(muted,paper,'Приглушённый на бумаге'),(white,orange,'Светлый на терракоте'),(ink,green,'Чернила на лайме')]):
    y=350+i*30;txt(caption,541,y,14);txt(ratio(a,b),913,y,13,ink,'M','right');rule(541,y+10,918,y+10)
block('Базовый текст 14–16 px. Подпись 12–13 px. Интервалы от 4 px; между смысловыми блоками от 24 px.',541,486,360,13,muted)
foot(3,'ПАЛИТРА  /  ТИПОГРАФИКА  /  КОНТРАСТ')

# 04 / cover language
header('03 / МЕДИА','Обложки как плакаты','Один геометрический жест на обложку. Форма передаёт характер записи без стоковых фотографий и декоративных эффектов.')
for i,(variant,name,kind,desc) in enumerate([
    ('field','Поле цвета','ВИДЕО / ВИТРИНА','Крупные дуги и точка, которую можно считывать как центр движения.'),
    ('signal','Тихий сигнал','АУДИО / КАТАЛОГ','Диагонали обозначают импульсы, диск удерживает фокус.'),
    ('wave','Мягкая волна','АУДИО / КАТАЛОГ','Последовательность дуг уходит с кадра и задаёт спокойный темп.')
]):
    x=42+i*297
    cover(x,174,278,206,variant)
    label(kind,x,405);txt(name,x,434,27,ink,'B');block(desc,x,457,263,14,muted)
block('При кадрировании оставляйте главный элемент видимым. Название записи повторяется в интерфейсе, а не живёт только внутри изображения.',43,515,870,13,muted)
foot(4,'ПЛАКАТЫ  /  КАДРИРОВАНИЕ')

# 05 / app mockups, indicative
header('04 / ПРИЛОЖЕНИЕ','Экран и управление','На широком экране слева закреплён раздел, в центре контент. Плеер сохраняет место и не исчезает при смене страницы.')
def theater(x,y,w,h,mobile=False):
    c.saveState();clip(x,y,w,h);rect(x,y,w,h,white)
    if not mobile:
        rail=122;rect(x,y,rail,h,olive);logo(x+10,y+13,24,paper)
        label('МЕДИАТЕКА',x+13,y+70,sub)
        rect(x+9,y+84,104,25,green,r=5);txt('Каталог',x+17,y+101,10,olive,'B')
        txt('Плейлисты',x+17,y+129,10,paper);txt('Войти',x+17,y+h-52,10,paper)
        x0=x+rail+16;width=w-rail-32
    else:
        logo(x+10,y+6,21,ink);txt('Вход',x+w-14,y+23,9,ink,'R','right')
        x0=x+12;width=w-24
    txt('Каталог',x0,y+(50 if mobile else 34),22 if mobile else 26,ink,'B')
    top=y+(62 if mobile else 49); hh=76 if mobile else 100
    cover(x0,top,width,hh)
    rule(x0,top+hh+15,x0+width,top+hh+15)
    for i,(name,k,v) in enumerate([('Тихий сигнал','Аудио','signal'),('Мягкая волна','Аудио','wave')]):
        yy=top+hh+21+i*(31 if mobile else 34)
        cover(x0,yy,22,22,v);txt(name,x0+29,yy+13,10,ink,'B')
        txt(k,x0+29 if mobile else x0+width-49,yy+(23 if mobile else 13),8,muted)
        play(x0+width-9,yy+11,8,ink,paper)
        rule(x0,yy+27,x0+width,yy+27)
    rect(x,y+h-34,w,34,olive)
    txt('Тихий сигнал',x+13,y+h-13,9,paper,'B')
    play(x+(w-26 if mobile else w*.53),y+h-17,10,green,olive)
    if not mobile:rule(x+w*.58,y+h-17,x+w-22,y+h-17,'#69705F',2);rule(x+w*.58,y+h-17,x+w*.72,y+h-17,green,2)
    c.restoreState();c.setStrokeColor(HexColor(line));c.setLineWidth(1);c.rect(x,H-y-h,w,h,fill=0,stroke=1)
theater(42,176,610,278)
theater(692,176,226,278,True)
label('ШИРОКИЙ ЭКРАН  /  КАТАЛОГ',42,477);label('ТЕЛЕФОН  /  КАТАЛОГ',692,477)
block('В каталоге есть витрина записи, список и фильтры. В плейлистах тот же ритм строк. В мобильной версии панель плеера остаётся компактной, а элементы навигации переходят вверх.',42,507,874,13,muted)
foot(5,'DESKTOP  /  MOBILE  /  PLAYER')

# 06 / states + QA
header('05 / ПРАВИЛА','Состояния и голос','Короткая подпись объясняет действие. Цвет дополняет текст и форму, но не является единственным признаком состояния.')
examples=[('ОСНОВНОЕ','Воспроизвести',olive,paper),('ВЫБРАНО','Музыка',green,ink),('ПРИОСТАНОВЛЕНО','Продолжить',paper,ink),('ОШИБКА','Не удалось загрузить',orange,white)]
for i,(cap,t,fc,tc) in enumerate(examples):
    x=42+i*221;label(cap,x,184)
    rect(x,197,210,42,fc,line if fc==paper else None,r=7)
    txt(t,x+13,223,13,tc,'B')
annotation('01','Личный раздел','Гостю объясните, зачем входить: «Войдите, чтобы сохранять плейлисты».',42,291,275)
annotation('02','Пустая выдача','Скажите, что произошло, и предложите шаг: «Ничего не найдено. Сбросьте фильтры».',340,291,275)
annotation('03','Удаление','Назовите объект. Просите подтверждение для удаления плейлиста, а не для удаления записи из черновика.',638,291,280)
rule(42,387,918,387)
label('ПЕРЕД ВЫПУСКОМ',42,411)
for i,(head,body) in enumerate([
    ('Клавиатура','Видимый фокус; основной сценарий проходим без мыши.'),
    ('Доступность','Иконки с текстом или именами; цели на телефоне от 44 px, где возможно.'),
    ('Медиаконтроль','Предсказуемая пауза и очередь; состояние видно после смены раздела.')
]):
    x=42+i*296
    txt(head,x,444,17,ink,'B');block(body,x,469,259,13,muted)
foot(6,'КОМПОНЕНТЫ  /  ТЕКСТ  /  ПРОВЕРКА')
c.save()
print(OUT)
