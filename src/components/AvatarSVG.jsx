// Deterministic illustrated portrait from name seed — pure JS, no deps, no network.
function intHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++)
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function pick(arr, n) {
  return arr[n % arr.length];
}

export default function AvatarSVG({ seed, size = 80 }) {
  const h = intHash(seed || 'x');
  const skins = ['#FDDCB5','#F0C082','#D4956A','#C07B4A','#8B5E3C','#5C3318','#3B1F0E'];
  const hairs = ['#0A0400','#1C0E06','#2C1A0A','#4A2C12','#7B5030','#C49060','#E8C89A'];
  const bgs   = ['#D4E8F4','#E4D4F4','#F4D4E4','#D4F4E4','#F4ECD4','#D4EAF0','#EED4F4'];
  const shirts= ['#1B2A4A','#A83228','#0A5E48','#4A235A','#7B3F00','#1A3A5C','#2D5A27'];
  const lipsArr=['#C06060','#A84848','#D07060','#B06868'];
  const skin  = pick(skins, h);
  const hair  = pick(hairs, h >> 3);
  const bg    = pick(bgs, h >> 6);
  const shirt = pick(shirts, h >> 9);
  const lip   = pick(lipsArr, h >> 12);
  const hairStyle = h % 5;
  const hasGlasses = (h >> 15) % 3 === 0;
  const faceW = 52 + (h % 10);
  const faceH = 62 + (h % 12);
  const cx = 50, cy = 54;
  const hw = faceW / 2, hh = faceH / 2;
  const eyeY = cy - hh * 0.18;
  const eyeX = hw * 0.52;
  const hairShapes = [
    `<ellipse cx="${cx}" cy="${cy-hh*0.62}" rx="${hw*1.08}" ry="${hh*0.52}" fill="${hair}"/>
     <rect x="${cx-hw*1.08}" y="${cy-hh*0.62}" width="${hw*0.28}" height="${hh*0.55}" rx="4" fill="${hair}"/>
     <rect x="${cx+hw*0.8}" y="${cy-hh*0.62}" width="${hw*0.28}" height="${hh*0.55}" rx="4" fill="${hair}"/>`,
    `<ellipse cx="${cx}" cy="${cy-hh*0.45}" rx="${hw*1.42}" ry="${hh*0.82}" fill="${hair}"/>`,
    `<ellipse cx="${cx}" cy="${cy-hh*0.6}" rx="${hw*1.05}" ry="${hh*0.5}" fill="${hair}"/>
     ${[-18,-9,0,9,18].map(x=>`<rect x="${cx+x-3.5}" y="${cy+hh*0.3}" width="7" height="${16+Math.abs(x)/3}" rx="3.5" fill="${hair}"/>`).join('')}`,
    `<ellipse cx="${cx}" cy="${cy-hh*0.62}" rx="${hw*1.0}" ry="${hh*0.52}" fill="${hair}"/>
     <ellipse cx="${cx}" cy="${cy-hh*0.88}" rx="${hw*0.5}" ry="${hh*0.26}" fill="${hair}"/>
     <ellipse cx="${cx-hw*0.5}" cy="${cy-hh*0.72}" rx="${hw*0.28}" ry="${hh*0.18}" fill="${hair}"/>
     <ellipse cx="${cx+hw*0.5}" cy="${cy-hh*0.72}" rx="${hw*0.28}" ry="${hh*0.18}" fill="${hair}"/>`,
    `<ellipse cx="${cx}" cy="${cy-hh*0.55}" rx="${hw*1.12}" ry="${hh*0.62}" fill="${hair}"/>
     <ellipse cx="${cx-hw*0.9}" cy="${cy}" rx="${hw*0.32}" ry="${hh*0.45}" fill="${hair}"/>
     <ellipse cx="${cx+hw*0.9}" cy="${cy}" rx="${hw*0.32}" ry="${hh*0.45}" fill="${hair}"/>`,
  ];

  return (
    <svg viewBox="0 0 100 118" width={size} height={size * 1.18} xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="118" fill={bg} rx="8"/>
      <ellipse cx={cx} cy="115" rx="46" ry="20" fill={shirt}/>
      <rect x={cx-9} y={cy+hh*0.7} width="18" height="22" rx="5" fill={skin}/>
      <ellipse cx={cx-hw-2} cy={cy+6} rx="6" ry="8" fill={skin}/>
      <ellipse cx={cx+hw+2} cy={cy+6} rx="6" ry="8" fill={skin}/>
      {hairStyle !== 1 && <g dangerouslySetInnerHTML={{__html: hairShapes[hairStyle]}}/>}
      <ellipse cx={cx} cy={cy} rx={hw} ry={hh} fill={skin}/>
      {hairStyle === 1 && <g dangerouslySetInnerHTML={{__html: hairShapes[1]}}/>}
      <ellipse cx={cx-hw*0.55} cy={cy} rx={hw*0.25} ry={hh*0.6} fill="rgba(0,0,0,0.04)"/>
      <ellipse cx={cx+hw*0.55} cy={cy} rx={hw*0.25} ry={hh*0.6} fill="rgba(0,0,0,0.04)"/>
      <path d={`M${cx-eyeX-6} ${eyeY-10} Q${cx-eyeX} ${eyeY-13} ${cx-eyeX+6} ${eyeY-10}`} stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d={`M${cx+eyeX-6} ${eyeY-10} Q${cx+eyeX} ${eyeY-13} ${cx+eyeX+6} ${eyeY-10}`} stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx={cx-eyeX} cy={eyeY} rx="7" ry="5" fill="white"/>
      <ellipse cx={cx+eyeX} cy={eyeY} rx="7" ry="5" fill="white"/>
      <circle cx={cx-eyeX} cy={eyeY} r="3.2" fill={pick(['#2C1810','#1A3A5C','#2E5D2E','#4A3020'],h>>18)}/>
      <circle cx={cx+eyeX} cy={eyeY} r="3.2" fill={pick(['#2C1810','#1A3A5C','#2E5D2E','#4A3020'],h>>18)}/>
      <circle cx={cx-eyeX+1.5} cy={eyeY-1.5} r="1.1" fill="white"/>
      <circle cx={cx+eyeX+1.5} cy={eyeY-1.5} r="1.1" fill="white"/>
      <path d={`M${cx-eyeX-7} ${eyeY-4} Q${cx-eyeX} ${eyeY-8} ${cx-eyeX+7} ${eyeY-4}`} stroke="#1A0800" strokeWidth="1.2" fill="none"/>
      <path d={`M${cx+eyeX-7} ${eyeY-4} Q${cx+eyeX} ${eyeY-8} ${cx+eyeX+7} ${eyeY-4}`} stroke="#1A0800" strokeWidth="1.2" fill="none"/>
      <ellipse cx={cx-4} cy={cy+hh*0.22} rx="3.5" ry="2.2" fill="rgba(0,0,0,0.09)"/>
      <ellipse cx={cx+4} cy={cy+hh*0.22} rx="3.5" ry="2.2" fill="rgba(0,0,0,0.09)"/>
      <path d={`M${cx} ${eyeY+6} Q${cx-3} ${cy+hh*0.18} ${cx-5} ${cy+hh*0.22} Q${cx} ${cy+hh*0.28} ${cx+5} ${cy+hh*0.22} Q${cx+3} ${cy+hh*0.18} ${cx} ${eyeY+6}`} fill="rgba(0,0,0,0.06)"/>
      <path d={`M${cx-10} ${cy+hh*0.42} Q${cx} ${cy+hh*0.56} ${cx+10} ${cy+hh*0.42}`} fill={lip}/>
      <path d={`M${cx-10} ${cy+hh*0.42} Q${cx} ${cy+hh*0.48} ${cx+10} ${cy+hh*0.42}`} fill="rgba(255,255,255,0.2)"/>
      {hasGlasses && <>
        <rect x={cx-23} y={eyeY-5} width="17" height="12" rx="4" fill="none" stroke="#444" strokeWidth="1.4"/>
        <rect x={cx+6} y={eyeY-5} width="17" height="12" rx="4" fill="none" stroke="#444" strokeWidth="1.4"/>
        <line x1={cx-6} y1={eyeY+1} x2={cx+6} y2={eyeY+1} stroke="#444" strokeWidth="1.3"/>
        <line x1={cx-33} y1={eyeY} x2={cx-23} y2={eyeY} stroke="#444" strokeWidth="1.1"/>
        <line x1={cx+23} y1={eyeY} x2={cx+33} y2={eyeY} stroke="#444" strokeWidth="1.1"/>
      </>}
    </svg>
  );
}
