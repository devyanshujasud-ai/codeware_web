import Image from 'next/image';
import { useId } from 'react';

// Keep each outline in its source photo's coordinate system. The window
// controls which vertical slice of the photo appears above the card footer.
const portraits = {
  mentor: {
    width: 652,
    height: 862,
    top: 102,
    windowHeight: 525,
    outline: `M 259 242
      C 261 209 267 181 298 159
      Q 310 148 336 149 Q 361 145 372 154
      C 394 169 420 194 424 222
      Q 427 254 419 268 L 413 277
      Q 411 290 404 296 L 395 318 L 395 326
      Q 419 327 437 339 Q 482 368 511 414
      L 543 455 Q 561 460 556 485 L 551 516
      Q 545 523 550 548 Q 556 595 531 610
      L 469 625 L 176 752 L 93 714
      L 126 704 Q 53 665 30 622 Q 24 593 34 563
      L 46 545 L 62 503 Q 82 443 101 422
      L 128 401 Q 142 373 155 371 L 202 354
      Q 216 349 224 336 Q 238 302 254 293
      Q 251 264 254 244 Q 255 238 259 242 Z`,
  },
  president: {
    width: 2281,
    height: 2345,
    top: 153,
    windowHeight: 1600,
    outline: `M 846 704
      C 832 649 824 562 818 525
      C 822 472 870 405 927 361
      Q 982 315 1065 301 Q 1151 283 1236 315
      C 1296 332 1340 374 1339 418
      Q 1356 433 1362 476 Q 1395 540 1368 643
      C 1392 645 1390 687 1377 720
      C 1367 746 1365 767 1371 789
      C 1376 808 1364 814 1345 813
      C 1339 813 1336 815 1335 822
      C 1331 858 1327 894 1305 920
      C 1297 930 1298 937 1300 952
      C 1302 967 1301 977 1310 988
      C 1333 1016 1345 1052 1370 1073
      C 1412 1108 1530 1179 1602 1220
      C 1696 1260 1758 1326 1778 1399
      Q 1816 1480 1822 1607 L 1850 1795
      L 395 1795 Q 406 1649 439 1522
      C 472 1400 505 1302 612 1253
      L 856 1136 Q 905 1088 954 1071
      Q 973 1024 956 963 Q 891 908 875 854
      C 854 855 852 831 847 808
      L 834 721 Q 831 702 846 704 Z`,
  },
};

type PortraitProps = {
  variant: keyof typeof portraits;
  src: string;
  name: string;
};

export default function LeadershipPortrait({ variant, src, name }: PortraitProps) {
  const clipId = useId();
  const { width, height, top, windowHeight, outline } = portraits[variant];

  return (
    <div className="pointer-events-none relative z-10 mt-3 h-[clamp(230px,78vw,390px)] overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-[6%] lg:mt-0 lg:h-[85%]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(#00d4ff 1px, transparent 1.2px) center / 6px 6px',
          maskImage: 'radial-gradient(ellipse 66% 48% at 50% 52%, black 20%, transparent 78%)',
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 h-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025] origin-bottom"
        style={{
          aspectRatio: `${width} / ${windowHeight}`,
          maskImage: 'linear-gradient(black 73%, transparent 99%)',
        }}
      >
        <div className="absolute w-full" style={{ top: `-${100 * top / windowHeight}%`, aspectRatio: `${width} / ${height}` }}>
          <svg aria-hidden="true" width="0" height="0" className="absolute">
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d={outline} transform={`scale(${1 / width} ${1 / height})`} />
              </clipPath>
            </defs>
          </svg>
          <Image src={src} alt={name} fill sizes="(min-width: 1024px) 825px, 560px" style={{ clipPath: `url(#${clipId})` }} />
        </div>
      </div>
    </div>
  );
}
