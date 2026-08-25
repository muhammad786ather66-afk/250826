import { CountryInfo } from '../types';

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerR: number, innerR: number, color: string) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerR;
    y = cy + Math.sin(rot) * outerR;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerR;
    y = cy + Math.sin(rot) * innerR;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerR);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawCrescent(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, cutR: number, offsetX: number, color: string) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx + offsetX, cy, cutR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export const COUNTRIES: CountryInfo[] = [
  {
    id: 'usa',
    name: 'USA',
    code: 'US',
    primaryColor: '#B22234',
    secondaryColor: '#FFFFFF',
    accentColor: '#3C3B6E',
    flagType: 'custom',
    personality: { aggression: 1.15, shortcutTendency: 0.7, agility: 1.0, bounciness: 1.1, speedMod: 1.02 },
    drawFlag: (ctx, r) => {
      // 13 Stripes
      const stripeH = (r * 2) / 13;
      for (let i = 0; i < 13; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#B22234' : '#FFFFFF';
        ctx.fillRect(-r, -r + i * stripeH, r * 2, stripeH + 0.5);
      }
      // Blue Canton
      ctx.fillStyle = '#3C3B6E';
      ctx.fillRect(-r, -r, r * 1.05, stripeH * 7);
      // Mini stars
      ctx.fillStyle = '#FFFFFF';
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const sx = -r + (col + 1) * (r * 0.26);
          const sy = -r + (row + 1) * (stripeH * 1.7);
          ctx.beginPath();
          ctx.arc(sx, sy, r * 0.04, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
  },
  {
    id: 'canada',
    name: 'Canada',
    code: 'CA',
    primaryColor: '#FF0000',
    secondaryColor: '#FFFFFF',
    accentColor: '#FF0000',
    flagType: 'custom',
    personality: { aggression: 0.9, shortcutTendency: 0.45, agility: 1.1, bounciness: 0.95, speedMod: 0.99 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#FF0000';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r * 0.5, -r, r, r * 2);
      // Maple leaf stylized
      ctx.fillStyle = '#FF0000';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.45);
      ctx.lineTo(r * 0.15, -r * 0.2);
      ctx.lineTo(r * 0.35, -r * 0.25);
      ctx.lineTo(r * 0.2, 0);
      ctx.lineTo(r * 0.3, r * 0.25);
      ctx.lineTo(r * 0.05, r * 0.15);
      ctx.lineTo(r * 0.04, r * 0.38);
      ctx.lineTo(-r * 0.04, r * 0.38);
      ctx.lineTo(-r * 0.05, r * 0.15);
      ctx.lineTo(-r * 0.3, r * 0.25);
      ctx.lineTo(-r * 0.2, 0);
      ctx.lineTo(-r * 0.35, -r * 0.25);
      ctx.lineTo(-r * 0.15, -r * 0.2);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'mexico',
    name: 'Mexico',
    code: 'MX',
    primaryColor: '#006847',
    secondaryColor: '#FFFFFF',
    accentColor: '#CE1126',
    flagType: 'tricolor-v',
    personality: { aggression: 1.05, shortcutTendency: 0.65, agility: 1.05, bounciness: 1.05, speedMod: 1.01 },
    drawFlag: (ctx, r) => {
      const w = (r * 2) / 3;
      ctx.fillStyle = '#006847';
      ctx.fillRect(-r, -r, w, r * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r + w, -r, w, r * 2);
      ctx.fillStyle = '#CE1126';
      ctx.fillRect(-r + w * 2, -r, w, r * 2);
      // Emblem center
      ctx.fillStyle = '#8B5A2B';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, 0, -r * 0.03, 5, r * 0.12, r * 0.05, '#D4AF37');
    },
  },
  {
    id: 'brazil',
    name: 'Brazil',
    code: 'BR',
    primaryColor: '#009739',
    secondaryColor: '#FEDD00',
    accentColor: '#012169',
    flagType: 'custom',
    personality: { aggression: 1.1, shortcutTendency: 0.8, agility: 1.15, bounciness: 1.12, speedMod: 1.03 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#009739';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // Yellow Rhombus
      ctx.fillStyle = '#FEDD00';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.7);
      ctx.lineTo(r * 0.8, 0);
      ctx.lineTo(0, r * 0.7);
      ctx.lineTo(-r * 0.8, 0);
      ctx.closePath();
      ctx.fill();
      // Blue Circle
      ctx.fillStyle = '#012169';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
      ctx.fill();
      // White curved band
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = r * 0.06;
      ctx.beginPath();
      ctx.arc(0, r * 0.2, r * 0.35, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    },
  },
  {
    id: 'argentina',
    name: 'Argentina',
    code: 'AR',
    primaryColor: '#75AADB',
    secondaryColor: '#FFFFFF',
    accentColor: '#F6B40E',
    flagType: 'tricolor-h',
    personality: { aggression: 1.05, shortcutTendency: 0.6, agility: 1.1, bounciness: 1.0, speedMod: 1.0 },
    drawFlag: (ctx, r) => {
      const h = (r * 2) / 3;
      ctx.fillStyle = '#75AADB';
      ctx.fillRect(-r, -r, r * 2, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r + h, r * 2, h);
      ctx.fillStyle = '#75AADB';
      ctx.fillRect(-r, -r + h * 2, r * 2, h);
      // Sol de Mayo
      drawStar(ctx, 0, 0, 16, r * 0.22, r * 0.12, '#F6B40E');
      ctx.fillStyle = '#B8860B';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'uk',
    name: 'UK',
    code: 'GB',
    primaryColor: '#012169',
    secondaryColor: '#C8102E',
    accentColor: '#FFFFFF',
    flagType: 'custom',
    personality: { aggression: 0.95, shortcutTendency: 0.5, agility: 1.0, bounciness: 1.0, speedMod: 0.99 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#012169';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // White Diagonals
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = r * 0.35;
      ctx.beginPath();
      ctx.moveTo(-r, -r);
      ctx.lineTo(r, r);
      ctx.moveTo(r, -r);
      ctx.lineTo(-r, r);
      ctx.stroke();
      // Red Diagonals
      ctx.strokeStyle = '#C8102E';
      ctx.lineWidth = r * 0.14;
      ctx.beginPath();
      ctx.moveTo(-r, -r);
      ctx.lineTo(r, r);
      ctx.moveTo(r, -r);
      ctx.lineTo(-r, r);
      ctx.stroke();
      // White Cross
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r * 0.3, r * 2, r * 0.6);
      ctx.fillRect(-r * 0.3, -r, r * 0.6, r * 2);
      // Red Cross
      ctx.fillStyle = '#C8102E';
      ctx.fillRect(-r, -r * 0.18, r * 2, r * 0.36);
      ctx.fillRect(-r * 0.18, -r, r * 0.36, r * 2);
    },
  },
  {
    id: 'france',
    name: 'France',
    code: 'FR',
    primaryColor: '#002654',
    secondaryColor: '#FFFFFF',
    accentColor: '#ED2939',
    flagType: 'tricolor-v',
    personality: { aggression: 1.0, shortcutTendency: 0.55, agility: 1.08, bounciness: 0.98, speedMod: 1.01 },
    drawFlag: (ctx, r) => {
      const w = (r * 2) / 3;
      ctx.fillStyle = '#002654';
      ctx.fillRect(-r, -r, w, r * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r + w, -r, w, r * 2);
      ctx.fillStyle = '#ED2939';
      ctx.fillRect(-r + w * 2, -r, w, r * 2);
    },
  },
  {
    id: 'germany',
    name: 'Germany',
    code: 'DE',
    primaryColor: '#000000',
    secondaryColor: '#DD0000',
    accentColor: '#FFCE00',
    flagType: 'tricolor-h',
    personality: { aggression: 1.12, shortcutTendency: 0.5, agility: 0.98, bounciness: 1.05, speedMod: 1.02 },
    drawFlag: (ctx, r) => {
      const h = (r * 2) / 3;
      ctx.fillStyle = '#111111';
      ctx.fillRect(-r, -r, r * 2, h);
      ctx.fillStyle = '#DD0000';
      ctx.fillRect(-r, -r + h, r * 2, h);
      ctx.fillStyle = '#FFCE00';
      ctx.fillRect(-r, -r + h * 2, r * 2, h);
    },
  },
  {
    id: 'italy',
    name: 'Italy',
    code: 'IT',
    primaryColor: '#009246',
    secondaryColor: '#FFFFFF',
    accentColor: '#CE2B37',
    flagType: 'tricolor-v',
    personality: { aggression: 1.05, shortcutTendency: 0.65, agility: 1.12, bounciness: 1.04, speedMod: 1.02 },
    drawFlag: (ctx, r) => {
      const w = (r * 2) / 3;
      ctx.fillStyle = '#009246';
      ctx.fillRect(-r, -r, w, r * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r + w, -r, w, r * 2);
      ctx.fillStyle = '#CE2B37';
      ctx.fillRect(-r + w * 2, -r, w, r * 2);
    },
  },
  {
    id: 'spain',
    name: 'Spain',
    code: 'ES',
    primaryColor: '#AA151B',
    secondaryColor: '#F1BF00',
    accentColor: '#AA151B',
    flagType: 'custom',
    personality: { aggression: 1.08, shortcutTendency: 0.6, agility: 1.06, bounciness: 1.02, speedMod: 1.0 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#AA151B';
      ctx.fillRect(-r, -r, r * 2, r * 0.5);
      ctx.fillStyle = '#F1BF00';
      ctx.fillRect(-r, -r * 0.5, r * 2, r);
      ctx.fillStyle = '#AA151B';
      ctx.fillRect(-r, r * 0.5, r * 2, r * 0.5);
      // Spanish shield
      ctx.fillStyle = '#AA151B';
      ctx.beginPath();
      ctx.arc(-r * 0.35, 0, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, -r * 0.35, -r * 0.05, 5, r * 0.12, r * 0.05, '#FFD700');
    },
  },
  {
    id: 'portugal',
    name: 'Portugal',
    code: 'PT',
    primaryColor: '#046A38',
    secondaryColor: '#DA291C',
    accentColor: '#FFD100',
    flagType: 'custom',
    personality: { aggression: 1.0, shortcutTendency: 0.55, agility: 1.08, bounciness: 1.0, speedMod: 1.0 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#046A38';
      ctx.fillRect(-r, -r, r * 0.8, r * 2);
      ctx.fillStyle = '#DA291C';
      ctx.fillRect(-r * 0.2, -r, r * 1.2, r * 2);
      // Armillary Sphere
      ctx.strokeStyle = '#FFD100';
      ctx.lineWidth = r * 0.06;
      ctx.beginPath();
      ctx.arc(-r * 0.2, 0, r * 0.26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r * 0.28, -r * 0.12, r * 0.16, r * 0.24);
      ctx.fillStyle = '#002654';
      ctx.fillRect(-r * 0.25, -r * 0.08, r * 0.1, r * 0.16);
    },
  },
  {
    id: 'turkey',
    name: 'Turkey',
    code: 'TR',
    primaryColor: '#E30A17',
    secondaryColor: '#FFFFFF',
    accentColor: '#E30A17',
    flagType: 'custom',
    personality: { aggression: 1.15, shortcutTendency: 0.7, agility: 1.04, bounciness: 1.08, speedMod: 1.02 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#E30A17';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      drawCrescent(ctx, -r * 0.15, 0, r * 0.45, r * 0.36, r * 0.14, '#FFFFFF');
      drawStar(ctx, r * 0.25, 0, 5, r * 0.2, r * 0.08, '#FFFFFF');
    },
  },
  {
    id: 'egypt',
    name: 'Egypt',
    code: 'EG',
    primaryColor: '#CE1126',
    secondaryColor: '#FFFFFF',
    accentColor: '#000000',
    flagType: 'tricolor-h',
    personality: { aggression: 0.98, shortcutTendency: 0.5, agility: 1.02, bounciness: 0.98, speedMod: 0.99 },
    drawFlag: (ctx, r) => {
      const h = (r * 2) / 3;
      ctx.fillStyle = '#CE1126';
      ctx.fillRect(-r, -r, r * 2, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r + h, r * 2, h);
      ctx.fillStyle = '#000000';
      ctx.fillRect(-r, -r + h * 2, r * 2, h);
      // Eagle of Saladin
      drawStar(ctx, 0, 0, 8, r * 0.2, r * 0.1, '#C89D3C');
    },
  },
  {
    id: 'saudi',
    name: 'Saudi Arabia',
    code: 'SA',
    primaryColor: '#006C35',
    secondaryColor: '#FFFFFF',
    accentColor: '#006C35',
    flagType: 'custom',
    personality: { aggression: 1.02, shortcutTendency: 0.58, agility: 1.0, bounciness: 1.02, speedMod: 1.0 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#006C35';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // White Calligraphy block and sword
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r * 0.5, -r * 0.2, r, r * 0.15);
      // Sword
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, r * 0.15);
      ctx.lineTo(r * 0.55, r * 0.15);
      ctx.lineTo(r * 0.45, r * 0.22);
      ctx.lineTo(-r * 0.45, r * 0.22);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    id: 'pakistan',
    name: 'Pakistan',
    code: 'PK',
    primaryColor: '#01411C',
    secondaryColor: '#FFFFFF',
    accentColor: '#01411C',
    flagType: 'custom',
    personality: { aggression: 1.12, shortcutTendency: 0.75, agility: 1.1, bounciness: 1.08, speedMod: 1.03 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r, r * 0.5, r * 2);
      ctx.fillStyle = '#01411C';
      ctx.fillRect(-r * 0.5, -r, r * 1.5, r * 2);
      // Crescent
      drawCrescent(ctx, r * 0.15, 0, r * 0.45, r * 0.38, r * 0.15, '#FFFFFF');
      // Star tilted
      drawStar(ctx, r * 0.38, -r * 0.15, 5, r * 0.18, r * 0.07, '#FFFFFF');
    },
  },
  {
    id: 'india',
    name: 'India',
    code: 'IN',
    primaryColor: '#FF9933',
    secondaryColor: '#FFFFFF',
    accentColor: '#138808',
    flagType: 'tricolor-h',
    personality: { aggression: 1.04, shortcutTendency: 0.68, agility: 1.08, bounciness: 1.04, speedMod: 1.01 },
    drawFlag: (ctx, r) => {
      const h = (r * 2) / 3;
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(-r, -r, r * 2, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r + h, r * 2, h);
      ctx.fillStyle = '#138808';
      ctx.fillRect(-r, -r + h * 2, r * 2, h);
      // Ashoka Chakra
      ctx.strokeStyle = '#000080';
      ctx.lineWidth = r * 0.05;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const ang = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * r * 0.2, Math.sin(ang) * r * 0.2);
        ctx.stroke();
      }
    },
  },
  {
    id: 'china',
    name: 'China',
    code: 'CN',
    primaryColor: '#DE2910',
    secondaryColor: '#FFDE00',
    accentColor: '#FFDE00',
    flagType: 'custom',
    personality: { aggression: 1.08, shortcutTendency: 0.6, agility: 1.02, bounciness: 1.06, speedMod: 1.01 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#DE2910';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // Big Star
      drawStar(ctx, -r * 0.45, -r * 0.45, 5, r * 0.3, r * 0.12, '#FFDE00');
      // 4 Small Stars
      const smallStars = [
        { x: -r * 0.1, y: -r * 0.65 },
        { x: -r * 0.02, y: -r * 0.45 },
        { x: -r * 0.05, y: -r * 0.25 },
        { x: -r * 0.15, y: -r * 0.1 },
      ];
      smallStars.forEach((s) => {
        drawStar(ctx, s.x, s.y, 5, r * 0.1, r * 0.04, '#FFDE00');
      });
    },
  },
  {
    id: 'japan',
    name: 'Japan',
    code: 'JP',
    primaryColor: '#FFFFFF',
    secondaryColor: '#BC002D',
    accentColor: '#BC002D',
    flagType: 'custom',
    personality: { aggression: 1.02, shortcutTendency: 0.72, agility: 1.15, bounciness: 1.05, speedMod: 1.03 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.fillStyle = '#BC002D';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: 'korea',
    name: 'South Korea',
    code: 'KR',
    primaryColor: '#FFFFFF',
    secondaryColor: '#CD2E3A',
    accentColor: '#0047A0',
    flagType: 'custom',
    personality: { aggression: 1.06, shortcutTendency: 0.68, agility: 1.14, bounciness: 1.08, speedMod: 1.02 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // Taegeuk
      ctx.fillStyle = '#CD2E3A';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0047A0';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, 0, Math.PI);
      ctx.fill();
      // Mini swirls
      ctx.fillStyle = '#CD2E3A';
      ctx.beginPath();
      ctx.arc(r * 0.19, 0, r * 0.19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0047A0';
      ctx.beginPath();
      ctx.arc(-r * 0.19, 0, r * 0.19, 0, Math.PI * 2);
      ctx.fill();
      // 4 Trigrams
      ctx.fillStyle = '#000000';
      ctx.fillRect(-r * 0.65, -r * 0.65, r * 0.25, r * 0.08);
      ctx.fillRect(r * 0.4, -r * 0.65, r * 0.25, r * 0.08);
      ctx.fillRect(-r * 0.65, r * 0.55, r * 0.25, r * 0.08);
      ctx.fillRect(r * 0.4, r * 0.55, r * 0.25, r * 0.08);
    },
  },
  {
    id: 'australia',
    name: 'Australia',
    code: 'AU',
    primaryColor: '#012169',
    secondaryColor: '#FFFFFF',
    accentColor: '#E4002B',
    flagType: 'custom',
    personality: { aggression: 1.08, shortcutTendency: 0.62, agility: 1.06, bounciness: 1.1, speedMod: 1.01 },
    drawFlag: (ctx, r) => {
      ctx.fillStyle = '#012169';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      // Canton mini Union Jack
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-r, -r, r * 0.9, r * 0.9);
      ctx.fillStyle = '#012169';
      ctx.fillRect(-r, -r, r * 0.4, r * 0.4);
      ctx.fillRect(-r * 0.5, -r, r * 0.4, r * 0.4);
      ctx.fillRect(-r, -r * 0.5, r * 0.4, r * 0.4);
      ctx.fillRect(-r * 0.5, -r * 0.5, r * 0.4, r * 0.4);
      ctx.fillStyle = '#E4002B';
      ctx.fillRect(-r, -r * 0.6, r * 0.9, r * 0.12);
      ctx.fillRect(-r * 0.6, -r, r * 0.12, r * 0.9);
      // Commonwealth Star
      drawStar(ctx, -r * 0.45, r * 0.4, 7, r * 0.22, r * 0.1, '#FFFFFF');
      // Southern Cross stars
      drawStar(ctx, r * 0.4, -r * 0.35, 7, r * 0.14, r * 0.06, '#FFFFFF');
      drawStar(ctx, r * 0.65, 0, 7, r * 0.14, r * 0.06, '#FFFFFF');
      drawStar(ctx, r * 0.3, r * 0.45, 7, r * 0.14, r * 0.06, '#FFFFFF');
      drawStar(ctx, r * 0.15, 0, 7, r * 0.1, r * 0.04, '#FFFFFF');
    },
  },
];
