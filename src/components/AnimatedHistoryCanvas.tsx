import React, { useEffect, useRef } from 'react';
import { LearningVideoChapter, VisualKey } from '../types/jelasena';
import { GENERATED_IMAGES } from './HistoricalVisual';

interface AnimatedHistoryCanvasProps {
  chapterId: LearningVideoChapter['id'];
  sceneIndex: number;
  sceneId: string;
  sceneTitle: string;
  highlightNote: string;
  visualKey: VisualKey;
  progress: number; // 0..1 within scene
  isPlaying: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Animated Grade 4 Explorer Guide Mascot ("Sena")
function drawExplorerHost(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number,
  isPlaying: boolean,
  bubbleText: string
) {
  const bob = isPlaying ? Math.sin(t * 4) * 4 : 0;
  const wave = isPlaying ? Math.sin(t * 5) * 0.25 : 0;
  const blink = isPlaying && Math.sin(t * 1.7) > 0.96;

  ctx.save();
  ctx.translate(x, y + bob);

  // Drop shadow
  ctx.fillStyle = 'rgba(44, 27, 16, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 86 - bob, 36, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body (Explorer vest)
  drawRoundedRect(ctx, -26, 20, 52, 54, 14);
  ctx.fillStyle = '#9A4206';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#2C1B10';
  ctx.stroke();

  // Scout neckerchief
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-16, 20);
  ctx.lineTo(16, 20);
  ctx.lineTo(0, 38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Waving right arm pointing toward scene
  ctx.save();
  ctx.translate(24, 30);
  ctx.rotate(-0.4 + wave);
  drawRoundedRect(ctx, 0, -6, 32, 12, 6);
  ctx.fillStyle = '#F3C69F';
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Head
  ctx.fillStyle = '#F3C69F';
  ctx.beginPath();
  ctx.arc(0, -8, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Explorer Hat
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.ellipse(0, -28, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -30, 20, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Eyes & Smile
  ctx.fillStyle = '#2C1B10';
  if (blink) {
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-13, -10);
    ctx.lineTo(-5, -10);
    ctx.moveTo(5, -10);
    ctx.lineTo(13, -10);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-9, -10, 3.2, 0, Math.PI * 2);
    ctx.arc(9, -10, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cheerful mouth
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -2, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Speech callout bubble above explorer
  if (bubbleText) {
    ctx.save();
    ctx.translate(20, -96);
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    const textW = Math.min(260, ctx.measureText(bubbleText).width + 26);
    drawRoundedRect(ctx, 0, 0, textW, 38, 12);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#9A4206';
    ctx.stroke();

    ctx.fillStyle = '#2C1B10';
    ctx.textBaseline = 'middle';
    ctx.fillText(bubbleText, 13, 19, textW - 22);
    ctx.restore();
  }

  ctx.restore();
}

function drawDriftingClouds(ctx: CanvasRenderingContext2D, t: number, width: number) {
  const clouds = [
    { baseX: 120, y: 78, scale: 1.0, speed: 14 },
    { baseX: 460, y: 58, scale: 0.78, speed: 10 },
    { baseX: 840, y: 90, scale: 1.15, speed: 17 },
  ];
  ctx.fillStyle = 'rgba(255, 250, 238, 0.72)';
  clouds.forEach((c) => {
    const x = ((c.baseX + t * c.speed) % (width + 200)) - 100;
    ctx.save();
    ctx.translate(x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.arc(24, -6, 26, 0, Math.PI * 2);
    ctx.arc(52, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawAnimatedWaves(
  ctx: CanvasRenderingContext2D,
  t: number,
  yBase: number,
  width: number,
  height: number,
  color1: string,
  color2: string
) {
  ctx.fillStyle = color1;
  ctx.beginPath();
  ctx.moveTo(0, yBase);
  for (let x = 0; x <= width; x += 20) {
    ctx.lineTo(x, yBase + Math.sin(x * 0.018 + t * 2.4) * 7);
  }
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = color2;
  ctx.beginPath();
  ctx.moveTo(0, yBase + 26);
  for (let x = 0; x <= width; x += 20) {
    ctx.lineTo(x, yBase + 26 + Math.cos(x * 0.022 - t * 2.8) * 6);
  }
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();
}

function drawSailingShip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
  isPhinisi: boolean
) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2.8) * 4);
  ctx.rotate(Math.sin(t * 2.1) * 0.03);
  ctx.scale(scale, scale);

  // Hull
  ctx.fillStyle = '#5D3116';
  ctx.strokeStyle = '#2C1B10';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-68, 0);
  ctx.lineTo(68, 0);
  ctx.lineTo(48, 24);
  ctx.lineTo(-48, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Masts
  ctx.fillStyle = '#3B2314';
  ctx.fillRect(-16, -92, 5, 92);
  ctx.fillRect(22, -74, 4, 74);

  if (isPhinisi) {
    // Phinisi triangular sails
    ctx.fillStyle = '#FFF6E3';
    ctx.beginPath();
    ctx.moveTo(-11, -88);
    ctx.lineTo(-56, -14);
    ctx.lineTo(-11, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(26, -70);
    ctx.lineTo(62, -14);
    ctx.lineTo(26, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Sriwijaya tanja sails
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.moveTo(-11, -86);
    ctx.quadraticCurveTo(28, -55, 22, -14);
    ctx.lineTo(-11, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(26, -68);
    ctx.quadraticCurveTo(56, -45, 52, -14);
    ctx.lineTo(26, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Flag waving
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(-11, -92);
  ctx.lineTo(8, -86 + Math.sin(t * 7) * 3);
  ctx.lineTo(-11, -80);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export const AnimatedHistoryCanvas: React.FC<AnimatedHistoryCanvasProps> = ({
  chapterId,
  sceneIndex,
  sceneId,
  sceneTitle,
  highlightNote,
  visualKey,
  progress,
  isPlaying,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgCacheRef = useRef<Record<string, HTMLImageElement>>({});
  const animTimeRef = useRef<number>(0);

  // Preload all generated illustrations once for instant composite framing inside the video
  useEffect(() => {
    Object.entries(GENERATED_IMAGES).forEach(([key, url]) => {
      if (!imgCacheRef.current[key]) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = url;
        imgCacheRef.current[key] = img;
      }
    });
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTimestamp = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;
      if (isPlaying) {
        animTimeRef.current += dt;
      }
      const t = animTimeRef.current + progress * 10;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = 960;
      const H = 540;

      // 1. Warm Sunset / Golden Hour Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, '#F7D794');
      skyGrad.addColorStop(0.55, '#F5E6CA');
      skyGrad.addColorStop(1, '#DFC496');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Sun / Glowing Dawn Orb
      const sunY = 125 - Math.sin(progress * Math.PI) * 28;
      const sunGrad = ctx.createRadialGradient(740, sunY, 12, 740, sunY, 120);
      sunGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      sunGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.35)');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(740, sunY, 120, 0, Math.PI * 2);
      ctx.fill();

      drawDriftingClouds(ctx, t, W);

      // Distant volcanic hills silhouette
      ctx.fillStyle = '#C9AA79';
      ctx.beginPath();
      ctx.moveTo(0, 340);
      ctx.lineTo(140, 250);
      ctx.lineTo(290, 315);
      ctx.lineTo(480, 235);
      ctx.lineTo(680, 310);
      ctx.lineTo(840, 240);
      ctx.lineTo(W, 305);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // 2. Scene-Specific Live Animated Illustration!
      if (sceneId === 'vh1') {
        // Kutai Yupa Pillars + Tarumanegara Flowing Canal
        drawAnimatedWaves(ctx, t, 360, W, H, '#5C8591', '#456B77');
        // Green riverbank
        ctx.fillStyle = '#738C56';
        ctx.beginPath();
        ctx.moveTo(0, 340);
        ctx.quadraticCurveTo(260, 325, 520, 365);
        ctx.lineTo(520, 540);
        ctx.lineTo(0, 540);
        ctx.closePath();
        ctx.fill();

        // Three rising glowing Yupa stones
        [210, 285, 360].forEach((px, i) => {
          const rise = Math.min(1, progress * 2.2 - i * 0.15);
          const offset = Math.max(0, 1 - rise) * 40;
          ctx.save();
          ctx.translate(px, 245 + offset);
          ctx.fillStyle = '#786250';
          ctx.strokeStyle = '#3B2314';
          ctx.lineWidth = 2.5;
          drawRoundedRect(ctx, -20, 0, 40, 105, 6);
          ctx.fill();
          ctx.stroke();
          // Glowing carved lines
          ctx.strokeStyle = `rgba(253, 230, 138, ${0.5 + Math.sin(t * 4 + i) * 0.35})`;
          ctx.beginPath();
          ctx.moveTo(-10, 22);
          ctx.lineTo(10, 22);
          ctx.moveTo(-10, 38);
          ctx.lineTo(8, 38);
          ctx.moveTo(-10, 54);
          ctx.lineTo(10, 54);
          ctx.stroke();
          ctx.restore();
        });

        // Moving river boat on Mahakam / Gomati
        drawSailingShip(ctx, 560 + ((t * 28) % 260), 375, 0.58, t, false);
      } else if (sceneId === 'vh2') {
        // Kalingga Justice Scales + Prambanan Spires
        ctx.fillStyle = '#8C6D46';
        ctx.fillRect(0, 360, W, 180);

        // Animated Ratu Shima Justice Scale on left
        ctx.save();
        ctx.translate(285, 290);
        ctx.fillStyle = '#4A2C16';
        ctx.fillRect(-6, -85, 12, 160);
        ctx.fillRect(-45, 70, 90, 14);
        const tilt = Math.sin(t * 2.2) * (1 - Math.min(1, progress * 1.5)) * 0.18;
        ctx.rotate(tilt);
        ctx.strokeStyle = '#3B2314';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-75, -75);
        ctx.lineTo(75, -75);
        ctx.stroke();
        // Scale pans
        [-75, 75].forEach((sx) => {
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, -75);
          ctx.lineTo(sx - 20, -25);
          ctx.moveTo(sx, -75);
          ctx.lineTo(sx + 20, -25);
          ctx.stroke();
          ctx.fillStyle = '#D97706';
          ctx.beginPath();
          ctx.arc(sx, -25, 22, 0, Math.PI);
          ctx.fill();
        });
        ctx.restore();

        // Sparkle stars above balanced scale
        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('⚖️ Adil & Jujur', 218, 175);
      } else if (sceneId === 'vh3') {
        // Kediri Lontar Scroll + Singosari Pamalayu Fleet
        drawAnimatedWaves(ctx, t, 355, W, H, '#557A86', '#3F606C');
        // Unrolling Lontar Scroll on left
        const scrollW = 120 + Math.min(1, progress * 1.8) * 140;
        ctx.save();
        ctx.translate(185, 200);
        drawRoundedRect(ctx, 0, 0, scrollW, 115, 8);
        ctx.fillStyle = '#FFF8E8';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#784B24';
        ctx.stroke();
        ctx.fillStyle = '#6D3E1E';
        ctx.fillRect(-10, -8, 16, 131);
        ctx.fillRect(scrollW - 6, -8, 16, 131);
        ctx.fillStyle = '#4A2C16';
        ctx.font = 'bold 16px "Fraunces", serif';
        if (scrollW > 180) {
          ctx.fillText('Bharatayuddha', 24, 42);
          ctx.font = '14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Sastra Jaya Kediri', 24, 68);
        }
        ctx.restore();

        // Singosari Pamalayu ship sailing east-west
        drawSailingShip(ctx, 430 + ((t * 36) % 240), 345, 0.72, t, false);
      } else if (sceneId === 'vh4') {
        // Majapahit Rotating Surya + Bhinneka Tunggal Ika Banner
        ctx.fillStyle = '#7A5430';
        ctx.fillRect(0, 370, W, 170);

        // Rotating Golden Surya Majapahit
        ctx.save();
        ctx.translate(310, 235);
        ctx.save();
        ctx.rotate(t * 0.35);
        for (let i = 0; i < 8; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI) / 4);
          ctx.fillStyle = '#D97706';
          ctx.strokeStyle = '#4A2C16';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-14, -54);
          ctx.lineTo(0, -104);
          ctx.lineTo(14, -54);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4A2C16';
        ctx.textAlign = 'center';
        ctx.font = 'bold 15px "Fraunces", serif';
        ctx.fillText('SURYA', 0, -4);
        ctx.fillText('MAJAPAHIT', 0, 16);
        ctx.restore();

        // Animated Banner
        drawRoundedRect(ctx, 185, 345, 255, 44, 10);
        ctx.fillStyle = '#3B2314';
        ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.textAlign = 'center';
        ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('✨ Bhinneka Tunggal Ika ✨', 312, 373);
        ctx.textAlign = 'left';
      } else if (chapterId === 'Buddha') {
        // Sriwijaya Maritime Ships & Borobudur Stupas
        drawAnimatedWaves(ctx, t, 345, W, H, '#4E7480', '#385863');
        if (sceneId === 'vb1' || sceneId === 'vb2') {
          drawSailingShip(ctx, 210 + ((t * 42) % 320), 335, 0.85, t, false);
          drawSailingShip(ctx, 380 + ((t * 26) % 240), 365, 0.58, t + 1, false);
          // Floating golden trade coin glow
          const coinPulse = Math.sin(t * 4) * 5;
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.arc(240, 200 + coinPulse, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#4A2C16';
          ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('SELAT MALAKA', 194, 240);
        } else {
          // Rising stepped Borobudur silhouette + glowing lotus
          ctx.fillStyle = '#6D5848';
          ctx.fillRect(175, 325, 260, 45);
          ctx.fillRect(205, 285, 200, 40);
          ctx.fillRect(235, 250, 140, 35);
          // Stupas
          [255, 305, 355].forEach((sx, i) => {
            ctx.fillStyle = '#8C7360';
            ctx.beginPath();
            ctx.arc(sx, 250, 18, Math.PI, 0);
            ctx.fill();
            // Stupa glow
            ctx.fillStyle = `rgba(253, 224, 71, ${0.4 + Math.sin(t * 3 + i) * 0.3})`;
            ctx.beginPath();
            ctx.arc(sx, 228, 7, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      } else if (chapterId === 'Islam') {
        if (sceneId === 'vi1') {
          // Spinning Dirham Gold Coins + Aceh Mosque Dome
          ctx.fillStyle = '#7A5430';
          ctx.fillRect(0, 370, W, 170);
          const spinScale = Math.abs(Math.cos(t * 2.2));
          ctx.save();
          ctx.translate(230, 250);
          ctx.scale(Math.max(0.2, spinScale), 1);
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#78350F';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 46, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#4A2C16';
          ctx.textAlign = 'center';
          ctx.font = 'bold 14px "Fraunces", serif';
          ctx.fillText('DIRHAM', 0, 5);
          ctx.restore();
          ctx.textAlign = 'left';

          // Dome
          ctx.fillStyle = '#3B2B20';
          ctx.beginPath();
          ctx.arc(385, 290, 54, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#FAF0DC';
          ctx.fillRect(325, 290, 120, 80);
        } else if (sceneId === 'vi2') {
          // Demak Meru 3-tier Roof + Dancing Wayang
          ctx.fillStyle = '#7A5430';
          ctx.fillRect(0, 370, W, 170);
          ctx.fillStyle = '#5D3116';
          ctx.strokeStyle = '#2C1B10';
          ctx.lineWidth = 2;
          // 3-tier roof
          [
            [210, 295, 390, 295, 300, 248],
            [235, 255, 365, 255, 300, 212],
            [260, 218, 340, 218, 300, 178],
          ].forEach((pts) => {
            ctx.beginPath();
            ctx.moveTo(pts[0], pts[1]);
            ctx.lineTo(pts[2], pts[3]);
            ctx.lineTo(pts[4], pts[5]);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          ctx.fillStyle = '#8C522B';
          ctx.fillRect(230, 295, 140, 75);
        } else if (sceneId === 'vi3') {
          // Twin Volcanoes Ternate-Tidore + Spice Boats
          drawAnimatedWaves(ctx, t, 355, W, H, '#4E7480', '#385863');
          ctx.fillStyle = '#5C6B4B';
          ctx.beginPath();
          ctx.moveTo(130, 355);
          ctx.lineTo(235, 195);
          ctx.lineTo(340, 355);
          ctx.moveTo(270, 355);
          ctx.lineTo(375, 215);
          ctx.lineTo(480, 355);
          ctx.fill();
          // Animated smoke puffs
          for (let i = 0; i < 3; i++) {
            const puffY = 185 - ((t * 22 + i * 25) % 60);
            ctx.fillStyle = `rgba(255,255,255,${0.55 - (185 - puffY) / 110})`;
            ctx.beginPath();
            ctx.arc(235 + Math.sin(t + i) * 8, puffY, 12 + i * 3, 0, Math.PI * 2);
            ctx.fill();
          }
          drawSailingShip(ctx, 290 + ((t * 32) % 220), 348, 0.72, t, false);
        } else {
          // Gowa-Tallo Phinisi Ship Gliding
          drawAnimatedWaves(ctx, t, 345, W, H, '#4E7480', '#385863');
          drawSailingShip(ctx, 240 + ((t * 40) % 280), 335, 0.92, t, true);
        }
      } else {
        // Peninggalan & Tradisi: Dancing Wayang + Pulsing Gamelan Sound Waves
        ctx.fillStyle = '#6E4726';
        ctx.fillRect(0, 370, W, 170);

        // Glowing Wayang screen
        drawRoundedRect(ctx, 185, 165, 250, 175, 14);
        ctx.fillStyle = '#FDE68A';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#3B2314';
        ctx.stroke();

        // Swaying Gunungan Wayang silhouette
        ctx.save();
        ctx.translate(310, 322);
        ctx.rotate(Math.sin(t * 2.5) * 0.08);
        ctx.fillStyle = '#2C1B10';
        ctx.beginPath();
        ctx.moveTo(0, -130);
        ctx.lineTo(48, -28);
        ctx.lineTo(28, 0);
        ctx.lineTo(-28, 0);
        ctx.lineTo(-48, -28);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Pulsing sound rings
        for (let r = 0; r < 2; r++) {
          const rad = 18 + ((t * 28 + r * 20) % 42);
          ctx.strokeStyle = `rgba(180, 83, 9, ${1 - rad / 65})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(410, 250, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 3. Framed Historical Artwork Window (Picture-in-Picture on Right Top)
      const refImg = imgCacheRef.current[visualKey];
      ctx.save();
      drawRoundedRect(ctx, 520, 44, 396, 260, 16);
      ctx.fillStyle = '#FFFDF8';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#3B2314';
      ctx.stroke();
      ctx.clip();

      if (refImg && refImg.complete && refImg.naturalWidth > 0) {
        const zoom = 1 + Math.sin(progress * Math.PI) * 0.08;
        const dw = 396 * zoom;
        const dh = 260 * zoom;
        ctx.drawImage(refImg, 520 - (dw - 396) / 2, 44 - (dh - 260) / 2, dw, dh);
      }
      ctx.restore();

      // 4. Animated Explorer Host Character ("Sena") guiding from Left Foreground
      const shortCallout = highlightNote.replace('Kata Kunci: ', '').replace('Warisan Kini: ', '');
      drawExplorerHost(ctx, 102, 340, t, isPlaying, shortCallout);

      // 5. Kinetic Title Lower-Third Bar inside Video Frame
      drawRoundedRect(ctx, 24, 446, 912, 72, 12);
      ctx.fillStyle = 'rgba(44, 27, 16, 0.90)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#D97706';
      ctx.stroke();

      ctx.fillStyle = '#FDE68A';
      ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Adegan ${sceneIndex + 1} · ${highlightNote}`, 44, 472);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px "Fraunces", Georgia, serif';
      ctx.fillText(sceneTitle, 44, 501, 870);

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [chapterId, sceneIndex, sceneId, sceneTitle, highlightNote, visualKey, progress, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={540}
      className="w-full h-full object-contain block bg-[#2C1B10]"
    />
  );
};
