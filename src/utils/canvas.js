const { createCanvas, loadImage, registerFont } = require('@napi-rs/canvas');
const { resolve } = require('path');

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();
}

async function createRankCard({ username, avatarURL, level, xp, rank }) {
  const width = 900;
  const height = 280;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#23272A');
  gradient.addColorStop(1, '#2C2F33');
  ctx.fillStyle = gradient;
  roundRect(ctx, 0, 0, width, height, 30);

  // Accent bar
  ctx.fillStyle = '#5865F2';
  roundRect(ctx, 0, 0, 12, height, 30);

  // Avatar
  const avatar = await loadImage(avatarURL);
  ctx.save();
  ctx.beginPath();
  ctx.arc(130, height / 2, 90, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(avatar, 40, height / 2 - 90, 180, 180);
  ctx.restore();

  // Text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(username, 260, 90);

  ctx.fillStyle = '#B9BBBE';
  ctx.font = '24px sans-serif';
  ctx.fillText(`Rang #${rank}  •  Niveau ${level}`, 260, 130);

  // Progress bar background
  ctx.fillStyle = '#1a1c1f';
  roundRect(ctx, 260, 170, 580, 30, 15);

  // Progress bar fill
  const maxXp = 5 * Math.pow(level, 2) + 50 * level + 100;
  const progress = Math.min(xp / maxXp, 1);
  const barGradient = ctx.createLinearGradient(260, 170, 840, 170);
  barGradient.addColorStop(0, '#5865F2');
  barGradient.addColorStop(1, '#57F287');
  ctx.fillStyle = barGradient;
  roundRect(ctx, 260, 170, 580 * progress, 30, 15);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '18px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${xp} / ${maxXp} XP`, 840, 225);

  return canvas.toBuffer('image/png');
}

async function createLeaderboard({ guildName, users }) {
  const width = 900;
  const height = 120 + users.length * 100;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#23272A');
  gradient.addColorStop(1, '#2C2F33');
  ctx.fillStyle = gradient;
  roundRect(ctx, 0, 0, width, height, 30);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(`Classement - ${guildName}`, 40, 70);

  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    const y = 110 + i * 100;

    ctx.fillStyle = i % 2 === 0 ? '#2C2F33' : '#36393F';
    roundRect(ctx, 30, y, 840, 80, 20);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`#${i + 1}`, 60, y + 50);

    ctx.font = '24px sans-serif';
    ctx.fillText(u.username.substring(0, 30), 140, y + 40);

    ctx.fillStyle = '#B9BBBE';
    ctx.font = '20px sans-serif';
    ctx.fillText(`Niveau ${u.level} • ${u.xp} XP`, 140, y + 68);
  }

  return canvas.toBuffer('image/png');
}

async function createWelcomeCard({ username, avatarURL, guildName, memberCount }) {
  const width = 900;
  const height = 320;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#5865F2');
  gradient.addColorStop(1, '#57F287');
  ctx.fillStyle = gradient;
  roundRect(ctx, 0, 0, width, height, 30);

  const avatar = await loadImage(avatarURL);
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, 120, 80, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(avatar, width / 2 - 80, 40, 160, 160);
  ctx.restore();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(`Bienvenue, ${username} !`, width / 2, 240);
  ctx.font = '24px sans-serif';
  ctx.fillText(`${guildName} • Membre #${memberCount}`, width / 2, 280);

  return canvas.toBuffer('image/png');
}

module.exports = { createRankCard, createLeaderboard, createWelcomeCard };
