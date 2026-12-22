import * as THREE from 'three';
import type { ScreenItem } from '../types';

const TEX_WIDTH = 540;
const TEX_HEIGHT = 1170; // exact 9:19.5 aspect ratio

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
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

function drawStatusBar(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#101828';
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.fillText('09:41', 42, 62);

  // Minimal battery/signal indicator on right
  ctx.fillStyle = '#101828';
  ctx.fillRect(468, 48, 28, 13);
  ctx.clearRect(471, 51, 22, 7);
  ctx.fillRect(473, 53, 18, 3);
  ctx.fillRect(497, 52, 3, 5);
}

function drawHonestMockupBadge(ctx: CanvasRenderingContext2D) {
  roundRect(ctx, 138, 92, 264, 34, 17);
  ctx.fillStyle = '#FFF4DF';
  ctx.fill();
  ctx.strokeStyle = 'rgba(122, 76, 0, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#7A4C00';
  ctx.font = '600 17px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Örnek Arayüz / Mockup', 270, 115);
  ctx.textAlign = 'left';
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill = '#FFFFFF',
) {
  ctx.save();
  ctx.shadowColor = 'rgba(16, 24, 40, 0.06)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, x, y, w, h, 24);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();

  roundRect(ctx, x, y, w, h, 24);
  ctx.strokeStyle = 'rgba(16, 24, 40, 0.07)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawBottomNav(ctx: CanvasRenderingContext2D, activeIndex: number) {
  drawCard(ctx, 28, 1054, 484, 78, 'rgba(255,255,255,0.96)');
  const labels = ['Ana Sayfa', 'Katalog', 'Quiz', 'İlerleme'];
  const step = 484 / 4;
  ctx.textAlign = 'center';
  labels.forEach((label, idx) => {
    const cx = 28 + step * idx + step / 2;
    const active = idx === activeIndex;
    ctx.beginPath();
    ctx.arc(cx, 1083, 8, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#0032A0' : '#CBD5E1';
    ctx.fill();

    ctx.fillStyle = active ? '#0032A0' : '#475569';
    ctx.font = active
      ? '600 15px Inter, system-ui, sans-serif'
      : '500 15px Inter, system-ui, sans-serif';
    ctx.fillText(label, cx, 1114);
  });
  ctx.textAlign = 'left';
}

function drawHomeScreen(ctx: CanvasRenderingContext2D, screen: ScreenItem) {
  // Greeting
  ctx.fillStyle = '#475569';
  ctx.font = '500 20px Inter, system-ui, sans-serif';
  ctx.fillText('BEÜN Academy', 38, 182);
  ctx.fillStyle = '#101828';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillText(screen.tabLabel, 38, 224);

  // Featured BEÜN blue card
  roundRect(ctx, 32, 260, 476, 200, 28);
  const grad = ctx.createLinearGradient(32, 260, 508, 460);
  grad.addColorStop(0, '#0032A0');
  grad.addColorStop(1, '#1E4DB7');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 17px Inter, system-ui, sans-serif';
  ctx.fillText('Örnek Öğrenme Yolu', 62, 312);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  ctx.fillText('Algoritma ve Programlama', 62, 356);

  // Progress bar
  roundRect(ctx, 62, 396, 360, 12, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fill();
  roundRect(ctx, 62, 396, 232, 12, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.fillStyle = '#101828';
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.fillText('Öne Çıkan Modüller', 38, 514);

  const highlights = screen.highlights.slice(0, 3);
  highlights.forEach((item, idx) => {
    const y = 542 + idx * 144;
    drawCard(ctx, 32, y, 476, 122);
    roundRect(ctx, 56, y + 32, 58, 58, 16);
    ctx.fillStyle = '#EEF2FB';
    ctx.fill();
    ctx.fillStyle = '#0032A0';
    ctx.font = '700 24px Inter, system-ui, sans-serif';
    ctx.fillText(`${idx + 1}`, 78, y + 69);

    ctx.fillStyle = '#101828';
    ctx.font = '600 21px Inter, system-ui, sans-serif';
    ctx.fillText(item.slice(0, 28), 134, y + 58);
    ctx.fillStyle = '#475569';
    ctx.font = '400 17px Inter, system-ui, sans-serif';
    ctx.fillText('Temsilî modül kartı', 134, y + 88);
  });

  drawBottomNav(ctx, 0);
}

function drawCatalogScreen(ctx: CanvasRenderingContext2D, screen: ScreenItem) {
  ctx.fillStyle = '#101828';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillText(screen.tabLabel, 38, 206);

  // Search bar
  drawCard(ctx, 32, 240, 476, 66);
  ctx.fillStyle = '#475569';
  ctx.font = '400 20px Inter, system-ui, sans-serif';
  ctx.fillText('Eğitim veya konu ara...', 64, 280);

  // Filter chips
  const chips = ['Tümü', 'Temel', 'Video', 'Quiz'];
  let cx = 32;
  chips.forEach((chip, idx) => {
    const w = idx === 0 ? 104 : 112;
    roundRect(ctx, cx, 332, w, 46, 23);
    ctx.fillStyle = idx === 0 ? '#0032A0' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = idx === 0 ? '#0032A0' : 'rgba(16,24,40,0.1)';
    ctx.stroke();
    ctx.fillStyle = idx === 0 ? '#FFFFFF' : '#344054';
    ctx.font = '600 17px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(chip, cx + w / 2, 361);
    ctx.textAlign = 'left';
    cx += w + 12;
  });

  const rows = [
    'Veri Yapıları Temelleri',
    'Modern Web Mimarisi',
    'Mobil Arayüz Tasarımı',
    'Temel İstatistik & Quiz',
  ];
  rows.forEach((title, idx) => {
    const y = 414 + idx * 148;
    drawCard(ctx, 32, y, 476, 126);
    roundRect(ctx, 56, y + 26, 74, 74, 18);
    ctx.fillStyle = idx % 2 === 0 ? '#EEF2FB' : '#F1F5F9';
    ctx.fill();
    ctx.fillStyle = '#0032A0';
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.fillText('BA', 75, y + 73);

    ctx.fillStyle = '#101828';
    ctx.font = '600 22px Inter, system-ui, sans-serif';
    ctx.fillText(title, 150, y + 58);
    ctx.fillStyle = '#475569';
    ctx.font = '400 17px Inter, system-ui, sans-serif';
    ctx.fillText('Dersler · Video · Örnek Quiz', 150, y + 88);
  });

  drawBottomNav(ctx, 1);
}

function drawQuizScreen(ctx: CanvasRenderingContext2D, screen: ScreenItem) {
  ctx.fillStyle = '#101828';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillText(screen.tabLabel, 38, 206);

  // Step indicator
  roundRect(ctx, 32, 240, 476, 10, 5);
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();
  roundRect(ctx, 32, 240, 290, 10, 5);
  ctx.fillStyle = '#0032A0';
  ctx.fill();

  // Question card
  drawCard(ctx, 32, 282, 476, 198);
  ctx.fillStyle = '#0032A0';
  ctx.font = '600 17px Inter, system-ui, sans-serif';
  ctx.fillText('Örnek Değerlendirme Sorusu', 60, 330);
  ctx.fillStyle = '#101828';
  ctx.font = '600 24px Inter, system-ui, sans-serif';
  ctx.fillText('Aşağıdakilerden hangisi düzenli', 60, 378);
  ctx.fillText('tekrarın temel amacıdır?', 60, 412);

  // Options
  const options = [
    'Kalıcı öğrenmeyi desteklemek',
    'Yalnızca süreyi kısaltmak',
    'Quiz sayısını azaltmak',
    'Ders notlarını gizlemek',
  ];
  options.forEach((opt, idx) => {
    const y = 514 + idx * 96;
    const selected = idx === 0;
    drawCard(ctx, 32, y, 476, 76, selected ? '#EEF2FB' : '#FFFFFF');
    if (selected) {
      roundRect(ctx, 32, y, 476, 76, 24);
      ctx.strokeStyle = '#0032A0';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(68, y + 38, 12, 0, Math.PI * 2);
    ctx.fillStyle = selected ? '#0032A0' : '#E2E8F0';
    ctx.fill();

    ctx.fillStyle = '#101828';
    ctx.font = '500 20px Inter, system-ui, sans-serif';
    ctx.fillText(opt, 98, y + 45);
  });

  // Action pill
  roundRect(ctx, 32, 926, 476, 72, 36);
  ctx.fillStyle = '#0032A0';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 21px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Yanıtı Kontrol Et', 270, 970);
  ctx.textAlign = 'left';

  drawBottomNav(ctx, 2);
}

function drawProgressScreen(ctx: CanvasRenderingContext2D, screen: ScreenItem) {
  ctx.fillStyle = '#101828';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillText(screen.tabLabel, 38, 206);

  // Summary card
  drawCard(ctx, 32, 246, 476, 224);
  ctx.fillStyle = '#475569';
  ctx.font = '500 18px Inter, system-ui, sans-serif';
  ctx.fillText('Örnek İlerleme Özeti', 60, 294);
  ctx.fillStyle = '#101828';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  ctx.fillText('Haftalık Çalışma Planı', 60, 336);

  // Minimal bar chart (illustrative proportions, no fake user stats)
  const bars = [0.45, 0.72, 0.56, 0.88, 0.62, 0.4, 0.78];
  const days = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];
  bars.forEach((ratio, idx) => {
    const bx = 66 + idx * 60;
    const bh = Math.round(ratio * 72);
    roundRect(ctx, bx, 424 - bh, 26, bh, 8);
    ctx.fillStyle = idx === 3 ? '#0032A0' : '#CBD5E1';
    ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.font = '500 14px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(days[idx], bx + 13, 448);
    ctx.textAlign = 'left';
  });

  // Profile / Milestones cards
  const cards = [
    { title: 'Tamamlanan Modüller', sub: 'Temsilî modül takibi' },
    { title: 'Yanlış Cevap Tekrarı', sub: 'Peşin tekrar listesi' },
    { title: 'Mini Projeler', sub: 'Uygulamalı çalışma alanı' },
  ];
  cards.forEach((card, idx) => {
    const y = 508 + idx * 144;
    drawCard(ctx, 32, y, 476, 120);
    roundRect(ctx, 56, y + 32, 56, 56, 16);
    ctx.fillStyle = '#EEF2FB';
    ctx.fill();
    ctx.fillStyle = '#0032A0';
    ctx.font = '700 22px Inter, system-ui, sans-serif';
    ctx.fillText('✓', 75, y + 68);

    ctx.fillStyle = '#101828';
    ctx.font = '600 22px Inter, system-ui, sans-serif';
    ctx.fillText(card.title, 134, y + 58);
    ctx.fillStyle = '#475569';
    ctx.font = '400 17px Inter, system-ui, sans-serif';
    ctx.fillText(card.sub, 134, y + 88);
  });

  drawBottomNav(ctx, 3);
}

export function createMockupScreenTexture(screen: ScreenItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_WIDTH;
  canvas.height = TEX_HEIGHT;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Clean Apple-like light canvas
    ctx.fillStyle = '#F5F7FA';
    ctx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);

    drawStatusBar(ctx);
    drawHonestMockupBadge(ctx);

    const key = screen.tabLabel.toLocaleLowerCase('tr-TR');
    if (key.includes('katalog')) {
      drawCatalogScreen(ctx, screen);
    } else if (key.includes('quiz')) {
      drawQuizScreen(ctx, screen);
    } else if (key.includes('ilerleme')) {
      drawProgressScreen(ctx, screen);
    } else {
      drawHomeScreen(ctx, screen);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export function loadRealScreenTexture(
  src: string,
  onLoad: (tex: THREE.Texture) => void,
  onError: () => void,
): void {
  const loader = new THREE.TextureLoader();
  loader.load(
    src,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      onLoad(tex);
    },
    undefined,
    onError,
  );
}
