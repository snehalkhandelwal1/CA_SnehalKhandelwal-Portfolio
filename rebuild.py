import fitz, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
from io import BytesIO
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
font_b='/usr/share/fonts/truetype/lato/Lato-Bold.ttf'

def rebuild(src,dest,kind):
    doc=fitz.open(src); pages=[]
    for i,page in enumerate(doc):
        pix=page.get_pixmap(matrix=fitz.Matrix(3.5,3.5),alpha=False)
        arr=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width,pix.n)
        if i==0:
            H,W=arr.shape[:2]
            if kind=='ai':
                # Original displayed page is 928 x 1200; replace only the portrait tile.
                refw,refh=928,1200; box=(100,142,300,345)
            else:
                # Original displayed page is 848 x 1200.
                refw,refh=848,1200; box=(50,184,250,382)
            sx,sy=W/refw,H/refh
            x0,y0,x1,y1=[int(v) for v in (box[0]*sx,box[1]*sy,box[2]*sx,box[3]*sy)]
            # Remove the portrait and its photographic background, then use a deliberate monogram tile.
            mask=np.zeros((H,W),np.uint8); mask[y0:y1,x0:x1]=255
            arr=cv2.inpaint(arr,mask,9,cv2.INPAINT_TELEA)
            im=Image.fromarray(arr); d=ImageDraw.Draw(im)
            # Rounded square mirrors the original newsletter's author-photo treatment.
            blue=(39,143,198)
            rad=int(22*sx)
            d.rounded_rectangle((x0,y0,x1,y1),radius=rad,fill=blue)
            f=ImageFont.truetype(font_b,int(54*sx))
            bb=d.textbbox((0,0),'SK',font=f); tw=bb[2]-bb[0]; th=bb[3]-bb[1]
            d.text((x0+(x1-x0-tw)/2,y0+(y1-y0-th)/2-bb[1]),'SK',font=f,fill=(255,255,255))
            arr=np.array(im)
        pages.append((arr,page.rect.width,page.rect.height))
    c=canvas.Canvas(dest)
    for arr,pw,ph in pages:
        c.setPageSize((pw,ph)); buf=BytesIO(); Image.fromarray(arr).save(buf,format='JPEG',quality=93,optimize=True); buf.seek(0); c.drawImage(ImageReader(buf),0,0,width=pw,height=ph); c.showPage()
    c.save()
rebuild('/mnt/data/files/ps_android_261128_1021.pdf','/mnt/data/AI_Automation_Article_No_Photo_REBUILT.pdf','ai')
rebuild('/mnt/data/files/ps_doc_261128_1023.pdf','/mnt/data/Gensol_Governance_Article_No_Photo_REBUILT.pdf','gensol')
