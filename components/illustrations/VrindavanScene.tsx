import { LotusMark } from "./Lotus";
import { FeatherMark } from "./PeacockFeather";

const ivory = "var(--color-ivory)";
const sage = "var(--color-sage)";
const krishna = "var(--color-krishna)";
const deep = "var(--color-krishna-deep)";
const gold = "var(--color-gold)";
const tint = (color: string, amount: number) => `color-mix(in srgb, ${color} ${amount}%, ${ivory})`;

/** [x, y, rotation, scale] */
type Placement = readonly [number, number, number, number];
const place = ([x, y, rotation, scale]: Placement) =>
  `translate(${x} ${y}) rotate(${rotation}) scale(${scale})`;

const leaves: readonly Placement[] = [
  [548, 118, -118, 1], [530, 100, -20, 0.9], [500, 82, -140, 1.05], [478, 72, -32, 0.95],
  [446, 64, -150, 1], [424, 59, -42, 0.9], [392, 57, 160, 1], [372, 57, -55, 0.85],
  [338, 62, 150, 0.95], [316, 66, -62, 0.85], [288, 75, 140, 0.9], [262, 86, -80, 0.8],
  [252, 91, 168, 0.85], [252, 91, 218, 0.8], [598, 70, 40, 1], [604, 48, -22, 0.95],
  [578, 190, 70, 0.9], [590, 130, 62, 1], [470, 118, 150, 0.75],
];

/** Kadamba blossoms: [x, y, radius] */
const blossoms = [
  [466, 142, 15], [318, 118, 13], [556, 168, 12],
] as const;

const twigs =
  "M488 77C484 96 474 112 467 127M330 64C328 80 322 94 319 105M566 124C566 138 560 148 557 156";

/** Short strokes of water: [x, y, length] */
const ripples = [
  [40, 466, 120], [60, 494, 110], [96, 520, 60], [180, 438, 74], [300, 430, 96], [322, 444, 54],
  [450, 446, 70], [500, 466, 130], [474, 490, 96], [560, 512, 110], [640, 448, 120], [690, 484, 140],
  [850, 462, 120], [820, 508, 180], [120, 442, 40], [548, 434, 60],
] as const;

const bloomRays = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const at = (radius: number) =>
    `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`;
  return `M${at(0.62)}L${at(1.22)}`;
}).join("");

function KadambaTree() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none" mask="url(#canopy-fade)">
      <path
        d="M556 562C578 470 568 380 562 300C558 236 566 170 588 108C600 72 606 40 608 6H636C630 60 616 108 606 150C592 214 594 270 600 330C606 410 610 490 634 562Z"
        fill={ivory}
      />
      <path
        d="M560 566C580 470 572 380 566 300C562 236 570 170 592 108C604 72 610 40 612 6L642 6C636 60 622 108 612 150C598 214 600 270 606 330C612 410 616 490 640 566Z"
        fill={tint("var(--color-beige)", 62)}
        stroke="none"
      />
      <path
        d="M556 562C578 470 568 380 562 300C558 236 566 170 588 108C600 72 606 40 608 6M634 562C610 490 606 410 600 330C594 270 592 214 606 150C616 108 630 60 636 6"
        stroke={sage}
        strokeWidth="1.5"
      />
      <path
        d="M586 520C592 450 588 400 584 340M590 300C584 250 588 210 596 170M604 520C600 480 598 450 597 420"
        stroke={sage}
        opacity=".7"
      />
      <path
        d="M570 172C548 112 470 66 392 57C336 52 288 70 248 93M578 140C556 96 474 58 392 52"
        stroke={sage}
        strokeWidth="1.5"
      />
      <path d={twigs} stroke={sage} strokeWidth="1.2" />
      {leaves.map((leaf) => (
        <g key={leaf.join()} transform={place(leaf)}>
          <path
            d="M2 2C14 -14 36 -15 54 2C36 17 14 17 2 2Z"
            fill={tint(sage, 34)}
            transform="translate(3 3)"
          />
          <path
            d="M0 0C12 -16 34 -17 52 0C34 15 12 15 0 0ZM0 0H40M14 0L21 -7M14 0L21 6M26 0L33 -6M26 0L33 5"
            stroke={sage}
            strokeWidth="1.2"
          />
        </g>
      ))}
      {blossoms.map(([x, y, radius]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${radius})`}>
          <circle r="1" fill={tint(gold, 40)} />
          <path d={bloomRays} stroke={gold} strokeWidth={1.1 / radius} />
        </g>
      ))}
    </g>
  );
}

function Krishna() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" fill="none" stroke={deep}>
      {/* Flute, held across his lips on the far side */}
      <path d="M396 283L524 262" stroke={gold} strokeWidth="6" />
      <path d="M396 283L524 262" stroke={ivory} strokeWidth="3" />
      <path d="M438 276l.1 0M454 273.400l.1 0M498 266l.1 0M512 263.700l.1 0" stroke={deep} strokeWidth="2.4" />

      {/* Seat and crossed legs */}
      <path
        d="M318 462C316 496 300 520 262 546C254 556 262 562 280 562H498C522 562 534 546 516 530C486 508 438 500 424 462Z"
        fill={tint(gold, 34)}
      />
      <path
        d="M424 478C432 506 462 520 500 534M418 488C420 520 440 538 474 548M400 484C398 516 404 540 420 556M372 486C368 514 366 536 370 558M344 484C338 508 332 530 326 548"
        stroke={gold}
        strokeWidth="1.2"
      />

      {/* Far arm, raised to the flute */}
      <path
        d="M428 334C456 340 486 372 500 402C505 414 494 420 484 412C466 400 450 388 440 384Z"
        fill={tint(krishna, 36)}
      />
      <path
        d="M484 412C500 420 507 410 503 396C500 356 492 318 482 284C482 274 466 272 463 282C466 316 468 346 472 368"
        fill={tint(krishna, 36)}
      />
      <path d="M467 304L484 299M468 310L486 305" stroke={gold} strokeWidth="1.5" />
      <path d="M448 350L434 372M453 354L440 376" stroke={gold} strokeWidth="1.5" />

      {/* Back */}
      <path
        d="M358 292C357 314 344 322 324 328C302 336 296 350 298 374C302 408 318 432 318 466C350 478 392 478 424 466C424 434 436 408 444 378C450 350 444 338 426 330C406 322 390 314 388 292Z"
        fill={tint(krishna, 36)}
      />
      <path d="M373 346C371 384 371 420 372 448" stroke={krishna} strokeWidth="1.2" />
      <path d="M346 372C338 382 338 398 344 406M402 372C410 382 410 398 404 406" stroke={krishna} strokeWidth="1.1" />

      {/* Shawl across the back, waistband, necklace */}
      <path
        d="M414 325C398 366 360 420 318 446L318 466C364 446 412 388 432 333Z"
        fill={tint(gold, 34)}
      />
      <path d="M420 328C402 374 362 432 318 456" stroke={gold} strokeWidth="1.1" />
      <path d="M318 462C350 475 392 475 424 462L425 474C392 487 350 487 317 474Z" fill={tint(gold, 55)} />
      <path d="M346 321C360 334 386 334 400 321" stroke={gold} strokeWidth="2.6" strokeDasharray=".1 5" />

      {/* Hair */}
      <path
        d="M373 222C396 222 406 242 405 264C405 278 402 288 396 296C398 304 390 310 385 303C382 312 372 312 370 304C365 312 355 309 356 301C349 303 344 296 348 290C342 282 340 274 340 262C340 240 350 222 373 222Z"
        fill={tint(deep, 58)}
      />
      <path
        d="M360 300C354 286 354 274 358 262M374 303C372 288 372 276 374 262M388 300C392 288 393 276 390 262"
        stroke={ivory}
        strokeWidth="1"
        opacity=".7"
      />
      <path
        d="M373 226C360 226 354 214 358 204C362 194 384 194 388 204C392 214 386 226 373 226Z"
        fill={tint(deep, 58)}
      />
      <path d="M364 218C366 208 374 202 382 202M372 222C374 214 380 209 386 210" stroke={ivory} strokeWidth="1" opacity=".7" />

      {/* Crown band and feather */}
      <g transform="translate(378 226) rotate(15) scale(.33)" strokeWidth="1">
        <FeatherMark />
      </g>
      <path d="M342 250C352 230 394 230 404 250L404 258C392 240 354 240 341 258Z" fill={tint(gold, 60)} stroke={gold} strokeWidth="1.3" />
      <path d="M357 226C366 231 380 231 389 226" stroke={gold} strokeWidth="3" strokeDasharray=".1 4.600" />
    </g>
  );
}

function Radha() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" fill="none" stroke={deep}>
      {/* Skirt, spread on the grass */}
      <path
        d="M206 440C196 490 160 524 112 548C100 558 112 566 132 566H338C350 548 338 490 330 446Z"
        fill={tint(krishna, 20)}
      />
      <path
        d="M118 552C170 560 280 560 340 556M126 545C176 553 284 552 341 548"
        stroke={gold}
        strokeWidth="1.2"
      />

      {/* Veil, falling from her head over her back */}
      <path
        d="M304 258C280 254 264 272 262 296C261 314 252 325 236 335C212 350 204 376 203 404C201 452 190 492 160 530C196 544 236 528 262 542C290 552 318 534 338 528C334 492 338 456 342 424C346 390 350 356 340 332C336 316 340 304 336 288C332 270 320 260 304 258Z"
        fill={tint("var(--color-beige)", 88)}
      />
      <path
        d="M166 522C198 534 236 520 262 533C290 543 316 526 337 520"
        stroke={gold}
        strokeWidth="1.4"
      />
      <path
        d="M168 516C200 527 236 513 263 526C290 536 316 519 337 513"
        stroke={gold}
        strokeWidth="2.4"
        strokeDasharray=".1 6"
      />
      <path
        d="M250 334C228 372 226 440 206 506M268 340C252 392 250 450 240 508M326 342C330 396 318 452 314 512M338 350C342 396 332 450 328 500"
        stroke={sage}
        strokeWidth="1.2"
      />
      <path d="M270 276C276 300 270 322 254 336M331 280C328 300 328 318 333 332" stroke={sage} strokeWidth="1.2" />

      {/* Her braid, seen through the veil, with jasmine */}
      <path
        d="M299 290C288 296 288 308 296 314C304 320 302 330 293 336C285 342 285 352 291 358C298 364 296 374 288 380C281 386 281 396 286 402C292 408 290 418 283 423C277 428 277 438 281 443C285 450 281 460 276 468"
        stroke={krishna}
        strokeWidth="1.3"
      />
      <path
        d="M299 290C308 296 306 308 296 314C286 320 285 330 293 336C302 342 300 352 291 358C282 364 280 374 288 380C295 386 294 396 286 402C279 408 277 418 283 423C289 428 287 438 281 443C276 450 275 460 276 468"
        stroke={krishna}
        strokeWidth="1.3"
      />
      <g fill={ivory} stroke={gold} strokeWidth="1.1">
        <circle cx="296" cy="314" r="3.400" />
        <circle cx="291" cy="358" r="3.200" />
        <circle cx="286" cy="402" r="3" />
        <circle cx="281" cy="443" r="2.800" />
      </g>
    </g>
  );
}

/**
 * Radha and Krishna from behind, watching the Yamuna by moonlight. The river
 * runs on past the edges of the drawing, so the parent decides where it ends.
 */
export function VrindavanScene({ title, className }: { title: string; className?: string }) {
  return (
    <svg viewBox="60 0 600 620" className={className} role="img" aria-label={title} overflow="visible">
      <defs>
        {/* The far river dissolves before it reaches the words beside it. */}
        <linearGradient id="river-fade" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="190" y2="0">
          <stop offset="0" stopColor={sage} stopOpacity="0" />
          <stop offset="1" stopColor={sage} />
        </linearGradient>
        <linearGradient id="canopy-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" />
          <stop offset=".11" stopColor="#fff" />
        </linearGradient>
        <mask id="canopy-fade" maskUnits="userSpaceOnUse" x="200" y="0" width="500" height="620">
          <rect x="200" width="500" height="620" fill="url(#canopy-gradient)" />
        </mask>
      </defs>
      <circle cx="322" cy="262" r="168" fill={tint("var(--color-beige)", 72)} />
      <circle cx="322" cy="262" r="178" fill="none" stroke={gold} strokeWidth="1" opacity=".55" />

      {/* Far bank and the river */}
      <g fill="none" stroke="url(#river-fade)" strokeLinecap="round" strokeWidth="1.2">
        <path d="M30 416C60 418 90 414 120 412C136 400 158 402 166 411C260 416 420 412 540 413C552 402 574 402 582 412C760 420 980 408 1500 418" />
        {ripples.map(([x, y, length]) => (
          <path key={`${x},${y}`} d={`M${x} ${y}q${length / 4} -5 ${length / 2} 0t${length / 2} 0`} opacity=".8" />
        ))}
      </g>

      <g transform="translate(88 512) scale(.3)">
        <LotusMark strokeWidth={3.600} />
      </g>
      <g transform="translate(40 534) scale(.2)">
        <LotusMark strokeWidth={5} />
      </g>

      <KadambaTree />

      {/* Near bank */}
      <path
        d="M-900 600C-500 580 -200 574 40 566C240 556 420 558 640 560C860 564 1100 590 1500 598"
        fill="none"
        stroke={sage}
        strokeWidth="1.5"
      />
      <Krishna />
      <Radha />
      <g fill="none" stroke={sage} strokeLinecap="round" strokeWidth="1.3">
        <path d="M70 566C68 552 62 544 54 538M74 566C75 548 78 538 84 530M78 566C82 556 88 550 96 547" />
        <path d="M538 562C537 548 532 540 525 535M542 562C543 546 547 536 553 530M546 562C550 552 556 547 563 545" />
        <path d="M380 590h60M180 596h90M470 602h36" opacity=".7" />
      </g>
    </svg>
  );
}
