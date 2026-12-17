/**
 * El monigote del hero, en línea para animarlo con CSS (app/persiana.css): tres martillazos desde
 * el codo con «¡TOC!», parpadeo (único bucle) y bigote que se menea al pasar o tocar.
 * Redibujado del mural de la persiana (monigote/monigote-principal.svg del encargo, viewBox
 * 1000 × 740). No se cambia la cara, el bigote ni la ropa. Grupos animables (id y clase, como en el encargo; solo hay uno por página):
 * .cuerpo, .brazo-formon, .cuello, .pelo, .cara, .cejas, .ojos > .parpados, .bigote,
 * .brazo-martillo > .martillo, .toc. Componente de servidor: 0 KB de JavaScript.
 */
export function Monigote({ className }: { className?: string }) {
  return (
    <div className={["monigote", className].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 1000 740" role="img" aria-label="Dibujo de El Manitas, con martillo y formón" className="block h-auto w-full">
<g stroke="#1A1A1A" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round">
<g id="cuerpo" className="cuerpo">
<path fill="#EE6A2C" d="M215 690C205 610 230 520 250 440C265 370 300 300 360 270L470 240L640 290C700 260 760 300 790 380C815 450 830 560 850 690Z"/>
<path fill="none" strokeWidth="8" d="M620 360C640 420 660 480 650 560M430 380C420 440 410 500 430 560"/>
<path fill="none" strokeWidth="10" d="M150 695C230 685 280 702 360 690C440 678 520 700 600 690C680 680 760 700 880 688"/>
</g>
<g id="brazo-formon" className="brazo-formon">
<path fill="#174489" d="M715 395C780 370 880 390 935 430C960 470 950 520 935 545C880 520 800 500 740 470Z"/>
<path fill="#FBF4E6" d="M940 540C930 580 880 600 820 598C770 596 700 600 640 600C600 600 572 575 575 548C578 515 605 500 640 505C700 500 760 495 815 500C870 505 920 515 940 540Z"/>
<path fill="#1A1A1A" d="M523 452C523 430 560 428 563 450C566 470 556 478 548 480L712 690C716 700 700 712 690 704L528 482C522 474 522 462 523 452Z"/>
<path fill="#FBF4E6" d="M590 520C620 505 660 510 668 530C676 552 668 580 645 595C620 610 588 600 580 578C572 556 572 532 590 520Z"/>
<path fill="none" strokeWidth="7" d="M605 545L650 540M608 566L652 562"/>
</g>
<g id="cuello" className="cuello">
<path fill="#174489" d="M395 250C420 300 440 350 470 400L520 330L470 240Z"/>
<path fill="#174489" d="M600 330C640 320 670 305 690 290C700 330 690 370 680 400C650 380 620 360 600 330Z"/>
</g>
<g id="pelo" className="pelo">
<path fill="#1A1A1A" d="M430 280C385 285 360 250 370 215C375 180 395 150 420 125C445 85 500 50 560 40C620 32 680 48 712 90C735 120 728 170 720 220C716 250 712 280 706 300L680 120C650 100 560 96 480 108C460 160 455 230 430 280Z"/>
<path fill="#1A1A1A" d="M372 238C350 250 345 275 360 292C375 302 395 296 405 285Z"/>
</g>
<g id="cara" className="cara">
<path fill="#FBF4E6" d="M480 108C560 96 650 100 690 118C700 170 700 240 688 290C670 330 630 355 580 358C530 358 495 330 478 290C462 240 466 160 480 108Z"/>
<path fill="#FBF4E6" d="M478 205C455 190 425 195 418 220C412 245 432 268 468 262Z"/>
<path fill="none" strokeWidth="7" d="M440 222C448 232 448 242 440 250"/>
<path fill="#FBF4E6" d="M568 175C572 210 590 230 606 248C614 262 600 276 585 272C574 280 556 278 548 266C540 256 548 244 558 238"/>
</g>
<g id="cejas" className="cejas" fill="#1A1A1A">
<path d="M505 170C520 150 560 152 572 168C556 168 530 170 512 180Z"/>
<path d="M605 162C625 148 660 152 672 166C655 166 630 166 612 174Z"/>
</g>
<g id="ojos" className="ojos">
<g className="parpados" fill="#1A1A1A" stroke="none">
<circle cx="540" cy="208" r="15"/>
<circle cx="636" cy="203" r="15"/>
</g>
</g>
<g id="bigote" className="bigote">
<path fill="#1A1A1A" d="M585 270C620 266 660 274 680 300C690 318 686 338 678 352C666 330 645 316 615 312C600 310 590 314 585 318C578 312 566 308 552 310C520 314 498 330 486 352C478 336 476 314 490 296C510 272 548 266 585 270Z"/>
<path fill="none" strokeWidth="7" d="M560 336 C575 342 595 342 610 336"/>
</g>
<g id="brazo-martillo" className="brazo-martillo">
<path fill="#174489" d="M110 385C170 360 240 370 285 400C300 430 290 460 270 480C210 470 140 470 80 470C55 450 70 400 110 385Z"/>
<g id="martillo" className="martillo">
<path fill="#1A1A1A" d="M222 248C250 228 300 222 335 232C345 244 342 262 330 266L304 262L408 438C414 450 400 460 390 452L284 270C260 276 238 280 226 272C216 266 214 256 222 248Z"/>
</g>
<path fill="#FBF4E6" d="M72 470C65 520 85 565 140 575C200 585 260 560 300 520C335 485 370 440 385 405C395 380 390 350 365 335C340 320 312 328 300 350C285 380 260 410 230 430C180 455 110 460 72 470Z"/>
<path fill="none" strokeWidth="7" d="M330 345C345 350 360 360 372 375M318 368C335 372 352 382 362 396"/>
</g>
<g id="toc" className="toc">
<path fill="#FFFFFF" d="M440 360L470 330L478 365L520 352L500 385L535 400L495 410L505 445L472 425L450 455L445 418L410 420L432 395L405 370Z" strokeWidth="7"/>
<text x="468" y="402" style={{ fontFamily: "var(--font-titulo)" }} fontWeight="700" fontSize="30" fill="#1A1A1A" stroke="none" textAnchor="middle">¡TOC!</text>
</g>
</g>
      </svg>
    </div>
  );
}
