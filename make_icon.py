from PIL import Image, ImageDraw, ImageFont
W=512; im=Image.new('RGB',(W,W),'#E8553F'); d=ImageDraw.Draw(im)
def font(sz):
    f=ImageFont.truetype('/System/Library/Fonts/SFNSRounded.ttf',sz)
    try: f.set_variation_by_name('Heavy')
    except Exception:
        try: f.set_variation_by_axes([900])
        except Exception: f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Black.ttf',sz)
    return f
d.rectangle((0,170,W,342),fill='#F7B32B')
d.text((256,262),'¡Va!',font=font(150),fill='white',anchor='mm',stroke_width=8,stroke_fill='#C43F2B')
d.rounded_rectangle((176,390,336,462),radius=36,fill='white')
d.text((256,428),'A1',font=font(56),fill='#E8553F',anchor='mm')
im.save('icon.png')
