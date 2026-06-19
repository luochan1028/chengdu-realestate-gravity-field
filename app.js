/* ========================================
 * 四川经济引力场 · 核心引擎
 * 包含：Canvas渲染、引力物理、交互控制、UI管理
 * ======================================== */

// ========== 全局状态 ==========
const AppState = {
  year: 2025,
  predictMode: false,
  selectedPlanet: null,
  hoveredPlanet: null,
  mouseX: 0,
  mouseY: 0,
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  centerX: 0,
  centerY: 0,
  planets: [],
  particles: [],
  star: null,
  time: 0,
  lastTime: 0,
  ripples: [],
  transitionProgress: 1
};

// ========== 行星类 ==========
class Planet {
  constructor(indicator, orbitAngle) {
    this.indicator = indicator;
    this.id = indicator.id;
    this.name = indicator.name;
    this.color = indicator.color;
    this.isCore = !!indicator.isCore;
    this.category = indicator.category;

    // 基础物理属性
    this.baseOrbitRadius = indicator.orbitRadius || 200;
    this.orbitRadius = this.baseOrbitRadius;
    this.targetOrbitRadius = this.baseOrbitRadius;
    this.orbitAngle = orbitAngle;
    this.orbitSpeed = this.calculateOrbitSpeed();

    // 视觉属性
    this.baseSize = this.calculateSize();
    this.size = this.baseSize;
    this.targetSize = this.baseSize;
    this.glowIntensity = 0;
    this.rotation = Math.random() * Math.PI * 2;

    // 状态
    this.hovered = false;
    this.selected = false;
    this.position = { x: 0, y: 0 };
    this.orbitEllipseFactor = 0.85 + Math.random() * 0.3;

    // 轨道残影
    this.trail = [];
    this.maxTrail = 8;

    // 生长动画
    this.spawnTime = performance.now();
    this.spawnDelay = Math.random() * 1000;
  }

  calculateOrbitSpeed() {
    const year = AppState.year;
    const growth = this.indicator.values[year]?.growth || 0;
    // 转速与增速相关，但保持合理范围
    return 0.008 + Math.abs(growth) * 0.0015;
  }

  calculateSize() {
    const weight = this.indicator.weight || 0.2;
    const baseSize = 6 + weight * 30;
    return this.isCore ? baseSize * 1.5 : baseSize;
  }

  update(dt) {
    const now = performance.now();
    const age = (now - this.spawnTime - this.spawnDelay) / 1500;
    const growthFactor = Math.min(1, Math.max(0, age));

    // 缓动到目标值
    this.orbitRadius += (this.targetOrbitRadius - this.orbitRadius) * 0.05;
    this.size += (this.targetSize - this.size) * 0.08;

    // 旋转前进（逆时针）
    this.orbitAngle += this.orbitSpeed * dt * (1 / 16.7);

    // 自转
    this.rotation += 0.01 + this.orbitSpeed * 0.5;

    // 计算位置（椭圆轨道）
    const radius = this.orbitRadius * growthFactor;
    this.position.x = AppState.centerX + Math.cos(this.orbitAngle) * radius;
    this.position.y = AppState.centerY + Math.sin(this.orbitAngle) * radius * this.orbitEllipseFactor;

    // 悬停效果
    const targetGlow = this.hovered || this.selected ? 1 : 0;
    this.glowIntensity += (targetGlow - this.glowIntensity) * 0.1;

    // 添加轨迹
    if (growthFactor > 0.5) {
      this.trail.push({ x: this.position.x, y: this.position.y, alpha: 0.5 });
      if (this.trail.length > this.maxTrail) this.trail.shift();

      // 淡出轨迹
      this.trail.forEach((t, i) => {
        t.alpha = (i + 1) / this.maxTrail * 0.3;
      });
    }
  }

  render(ctx) {
    if (this.isCore) return; // 中心恒星单独渲染

    const { x, y } = this.position;

    // ===== 轨道线 =====
    ctx.beginPath();
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 + this.glowIntensity * 0.15})`;
    ctx.lineWidth = 1;
    ctx.ellipse(AppState.centerX, AppState.centerY,
      this.orbitRadius, this.orbitRadius * this.orbitEllipseFactor,
      0, 0, Math.PI * 2);
    ctx.stroke();

    // ===== 预测轨道 =====
    if (AppState.predictMode) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.15)';
      ctx.setLineDash([4, 6]);
      ctx.ellipse(AppState.centerX, AppState.centerY,
        this.orbitRadius * 1.15, this.orbitRadius * 1.15 * this.orbitEllipseFactor,
        0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // ===== 行星轨迹残影 =====
    for (let i = 0; i < this.trail.length - 1; i++) {
      const t1 = this.trail[i];
      const t2 = this.trail[i + 1];
      ctx.beginPath();
      ctx.strokeStyle = hexToRgba(this.color, t1.alpha);
      ctx.lineWidth = 1;
      ctx.moveTo(t1.x, t1.y);
      ctx.lineTo(t2.x, t2.y);
      ctx.stroke();
    }

    // ===== 引力线（悬停时显示与恒星和核心指标的连线） =====
    if (this.glowIntensity > 0.1) {
      // 连接中心恒星
      ctx.beginPath();
      const gradient = ctx.createLinearGradient(x, y, AppState.centerX, AppState.centerY);
      gradient.addColorStop(0, hexToRgba(this.color, 0.6));
      gradient.addColorStop(1, 'rgba(255, 215, 0, 0.2)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1 + this.glowIntensity * 2;
      ctx.moveTo(x, y);
      ctx.lineTo(AppState.centerX, AppState.centerY);
      ctx.stroke();

      // 显示关联度数值
      const midX = (x + AppState.centerX) / 2;
      const midY = (y + AppState.centerY) / 2;
      const corr = Math.abs(DataTools.getCorrelation(this.id));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = '11px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`关联度 ${(corr * 100).toFixed(0)}%`, midX, midY - 4);
    }

    // ===== 行星光晕 =====
    const glowSize = this.size * (2 + this.glowIntensity * 3);
    const glow = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
    glow.addColorStop(0, hexToRgba(this.color, 0.4 + this.glowIntensity * 0.2));
    glow.addColorStop(0.5, hexToRgba(this.color, 0.1 + this.glowIntensity * 0.1));
    glow.addColorStop(1, hexToRgba(this.color, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, glowSize, 0, Math.PI * 2);
    ctx.fill();

    // ===== 行星本体 =====
    const bodyGradient = ctx.createRadialGradient(x - this.size * 0.3, y - this.size * 0.3, 0, x, y, this.size);
    bodyGradient.addColorStop(0, lightenColor(this.color, 40));
    bodyGradient.addColorStop(0.6, this.color);
    bodyGradient.addColorStop(1, darkenColor(this.color, 30));

    ctx.beginPath();
    ctx.fillStyle = bodyGradient;
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();

    // 高光
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.arc(x - this.size * 0.3, y - this.size * 0.3, this.size * 0.3, 0, Math.PI * 2);
    ctx.fill();

    // ===== 增速标识（小箭头） =====
    const growth = this.indicator.values[AppState.year]?.growth || 0;
    const arrowColor = growth >= 0 ? '#4fc3f7' : '#ff6b6b';

    if (Math.abs(growth) > 0.5) {
      ctx.save();
      ctx.translate(x, y - this.size - 10);
      ctx.fillStyle = arrowColor;
      ctx.font = 'bold 10px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((growth >= 0 ? '+' : '') + growth.toFixed(1) + '%', 0, 0);
      ctx.restore();
    }

    // ===== 行星名称（悬停或选中时显示） =====
    if (this.glowIntensity > 0.3) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.font = '13px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.name, x, y + this.size + 28);

      // 数值
      const value = this.indicator.values[AppState.year]?.value || 0;
      const unit = this.indicator.unit || '';
      ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
      ctx.font = 'bold 12px "Space Grotesk", sans-serif';
      ctx.fillText(formatNumber(value) + ' ' + unit, x, y + this.size + 44);
    }
  }

  contains(px, py) {
    const dx = px - this.position.x;
    const dy = py - this.position.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < this.size + 15;
  }

  setYear(year) {
    // 调整目标轨道半径（根据该年数据）
    const yearData = this.indicator.values[year];
    if (yearData) {
      const growthFactor = 0.8 + yearData.growth * 0.02;
      this.targetOrbitRadius = this.baseOrbitRadius * Math.max(0.5, Math.min(1.5, growthFactor));
      this.targetSize = this.baseSize * (0.8 + (yearData.growth * 0.02));
      this.targetSize = Math.max(5, Math.min(30, this.targetSize));
    }
    this.orbitSpeed = this.calculateOrbitSpeed();
  }
}

// ========== 中心恒星（GDP） ==========
class Star {
  constructor(indicator) {
    this.indicator = indicator;
    this.size = 40;
    this.baseSize = 40;
    this.glowPulse = 0;
    this.rotation = 0;
  }

  update(dt) {
    this.glowPulse += dt * 0.003;
    this.rotation += dt * 0.0005;

    // 根据 GDP 增速调整大小
    const yearData = this.indicator.values[AppState.year];
    if (yearData) {
      const targetSize = 35 + yearData.growth * 1.5;
      this.size += (targetSize - this.size) * 0.05;
    }
  }

  render(ctx) {
    const x = AppState.centerX;
    const y = AppState.centerY;

    // ===== 外层巨大光晕 =====
    const outerGlow = ctx.createRadialGradient(x, y, 0, x, y, this.size * 6);
    outerGlow.addColorStop(0, 'rgba(255, 71, 87, 0.35)');
    outerGlow.addColorStop(0.3, 'rgba(255, 71, 87, 0.12)');
    outerGlow.addColorStop(1, 'rgba(255, 71, 87, 0)');
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(x, y, this.size * 6, 0, Math.PI * 2);
    ctx.fill();

    // ===== 脉冲光环 =====
    for (let i = 0; i < 3; i++) {
      const pulse = (this.glowPulse + i * 0.33) % 1;
      const pulseRadius = this.size * (1 + pulse * 3);
      const pulseAlpha = (1 - pulse) * 0.15;

      ctx.beginPath();
      ctx.strokeStyle = `rgba(255, 71, 87, ${pulseAlpha})`;
      ctx.lineWidth = 2 - pulse;
      ctx.arc(x, y, pulseRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // ===== 中层光晕 =====
    const midGlow = ctx.createRadialGradient(x, y, 0, x, y, this.size * 2.5);
    midGlow.addColorStop(0, 'rgba(255, 140, 120, 0.5)');
    midGlow.addColorStop(0.5, 'rgba(255, 71, 87, 0.2)');
    midGlow.addColorStop(1, 'rgba(255, 71, 87, 0)');
    ctx.fillStyle = midGlow;
    ctx.beginPath();
    ctx.arc(x, y, this.size * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // ===== 恒星本体 =====
    const bodyGradient = ctx.createRadialGradient(x - this.size * 0.3, y - this.size * 0.3, 0, x, y, this.size);
    bodyGradient.addColorStop(0, '#ffcdd2');
    bodyGradient.addColorStop(0.4, '#ff4757');
    bodyGradient.addColorStop(0.8, '#c0392b');
    bodyGradient.addColorStop(1, '#7b241c');

    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();

    // ===== 内部光芒纹理 =====
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = 0.3;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      const angle = (i / 8) * Math.PI * 2;
      ctx.strokeStyle = `rgba(255, 200, 200, 0.3)`;
      ctx.lineWidth = 1;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * this.size * 0.9, Math.sin(angle) * this.size * 0.9);
      ctx.stroke();
    }
    ctx.restore();

    // ===== 中心高光 =====
    const highlightSize = this.size * 0.4;
    const highlight = ctx.createRadialGradient(
      x - highlightSize * 0.3, y - highlightSize * 0.3, 0,
      x - highlightSize * 0.3, y - highlightSize * 0.3, highlightSize
    );
    highlight.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    highlight.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = highlight;
    ctx.beginPath();
    ctx.arc(x - highlightSize * 0.3, y - highlightSize * 0.3, highlightSize, 0, Math.PI * 2);
    ctx.fill();

    // ===== 标签 =====
    ctx.fillStyle = 'rgba(255, 140, 140, 1)';
    ctx.font = 'bold 14px "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.indicator.name, x, y + this.size + 28);

    const yearData = this.indicator.values[AppState.year];
    if (yearData) {
      ctx.fillStyle = '#ffeaea';
      ctx.font = 'bold 20px "Space Grotesk", sans-serif';
      ctx.fillText(formatNumber(yearData.value) + ' 亿', x, y + this.size + 52);

      ctx.fillStyle = yearData.growth >= 0 ? '#ff9f43' : '#ff6b81';
      ctx.font = 'bold 13px "Space Grotesk", sans-serif';
      ctx.fillText(`${yearData.growth >= 0 ? '+' : ''}${yearData.growth}%`, x, y + this.size + 72);
    }
  }

  contains(px, py) {
    const dx = px - AppState.centerX;
    const dy = py - AppState.centerY;
    return Math.sqrt(dx * dx + dy * dy) < this.size + 20;
  }
}

// ========== 粒子系统（背景尘埃） ==========
class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    // 在画布范围内随机分布
    this.x = Math.random() * AppState.width;
    this.y = Math.random() * AppState.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.size = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.color = Math.random() > 0.7 ? '#ffd700' : (Math.random() > 0.5 ? '#4fc3f7' : '#ffffff');
    this.phase = Math.random() * Math.PI * 2;
  }

  update(dt) {
    // 向中心缓慢靠拢（引力效果）
    const dx = AppState.centerX - this.x;
    const dy = AppState.centerY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 50) {
      const force = Math.min(0.01, 300 / (dist * dist));
      this.vx += dx / dist * force;
      this.vy += dy / dist * force;
    }

    // 如果有悬停行星，额外吸引
    if (AppState.hoveredPlanet) {
      const pdx = AppState.hoveredPlanet.position.x - this.x;
      const pdy = AppState.hoveredPlanet.position.y - this.y;
      const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
      if (pdist > 20 && pdist < 200) {
        const pforce = 50 / (pdist * pdist);
        this.vx += pdx / pdist * pforce;
        this.vy += pdy / pdist * pforce;
      }
    }

    this.x += this.vx * dt * 0.06;
    this.y += this.vy * dt * 0.06;

    // 阻尼
    this.vx *= 0.99;
    this.vy *= 0.99;

    // 相位闪烁
    this.phase += dt * 0.003;

    // 边界处理
    if (this.x < 0 || this.x > AppState.width || this.y < 0 || this.y > AppState.height) {
      this.reset();
    }
  }

  render(ctx) {
    const twinkle = 0.5 + Math.sin(this.phase) * 0.5;
    ctx.fillStyle = hexToRgba(this.color, this.alpha * twinkle);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ========== 涟漪效果 ==========
class Ripple {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.radius = 5;
    this.maxRadius = 200;
    this.alpha = 0.5;
    this.color = color;
  }

  update() {
    this.radius += 4;
    this.alpha = 0.5 * (1 - this.radius / this.maxRadius);
  }

  render(ctx) {
    ctx.beginPath();
    ctx.strokeStyle = hexToRgba(this.color, this.alpha);
    ctx.lineWidth = 2 * (1 - this.radius / this.maxRadius);
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  isDead() {
    return this.radius >= this.maxRadius;
  }
}

// ========== 辅助函数 ==========
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function lightenColor(hex, percent) {
  const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + percent);
  const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + percent);
  const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + percent);
  return `rgb(${r}, ${g}, ${b})`;
}

function darkenColor(hex, percent) {
  const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - percent);
  const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - percent);
  const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - percent);
  return `rgb(${r}, ${g}, ${b})`;
}

function formatNumber(num) {
  if (num >= 10000) {
    return num.toLocaleString();
  }
  return num.toLocaleString();
}

// ========== 初始化 ==========
function initGravityField() {
  // 设置 Canvas
  const canvas = document.getElementById('gravityField');
  const ctx = canvas.getContext('2d');
  AppState.canvas = canvas;
  AppState.ctx = ctx;

  // 调整大小
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // 创建行星
  const indicators = DataTools.getByYear(AppState.year);
  const nonCore = indicators.filter(i => !i.isCore);
  const angleStep = (Math.PI * 2) / nonCore.length;

  // 中心恒星（GDP）
  const gdpIndicator = indicators.find(i => i.id === 'gdp');
  AppState.star = new Star(gdpIndicator);

  // 创建行星
  AppState.planets = nonCore.map((ind, idx) => {
    const planet = new Planet(ind, -Math.PI / 2 + idx * angleStep);
    planet.setYear(AppState.year);
    return planet;
  });

  // 创建背景粒子
  AppState.particles = [];
  for (let i = 0; i < 150; i++) {
    AppState.particles.push(new Particle());
  }

  // 注册事件
  canvas.addEventListener('mousemove', handleMouseMove);
  canvas.addEventListener('click', handleClick);
  canvas.addEventListener('mouseleave', () => {
    AppState.hoveredPlanet = null;
    AppState.planets.forEach(p => p.hovered = false);
  });

  // UI 控制
  document.querySelectorAll('.year-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const newYear = parseInt(btn.dataset.year);
      if (newYear !== AppState.year) {
        switchYear(newYear);
      }
    });
  });

  const predictToggle = document.getElementById('predictToggle');
  predictToggle.addEventListener('change', (e) => {
    AppState.predictMode = e.target.checked;
    updateInsights();
  });

  // 渲染初始 UI
  renderIndicatorList();
  renderSummary();
  updateInsights();

  // 启动动画循环
  AppState.lastTime = performance.now();
  requestAnimationFrame(animate);
}

function resizeCanvas() {
  const canvas = AppState.canvas;
  const container = canvas.parentElement;
  const dpr = window.devicePixelRatio || 1;

  const rect = container.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';

  AppState.ctx.scale(dpr, dpr);
  AppState.width = rect.width;
  AppState.height = rect.height;
  AppState.centerX = rect.width / 2;
  AppState.centerY = rect.height / 2;

  // 如果行星已存在，重新生成位置
  if (AppState.planets.length > 0) {
    const indicators = DataTools.getByYear(AppState.year);
    const nonCore = indicators.filter(i => !i.isCore);
    const angleStep = (Math.PI * 2) / nonCore.length;
    AppState.planets.forEach((planet, idx) => {
      // 保持当前角度，只更新位置（在下次 update 中完成）
    });
  }
}

// ========== 鼠标交互 ==========
function handleMouseMove(e) {
  const rect = AppState.canvas.getBoundingClientRect();
  AppState.mouseX = e.clientX - rect.left;
  AppState.mouseY = e.clientY - rect.top;

  // 检查悬停
  let foundPlanet = null;

  // 先检查中心恒星
  if (AppState.star && AppState.star.contains(AppState.mouseX, AppState.mouseY)) {
    foundPlanet = AppState.star;
  }

  // 检查其他行星（从大到小，优先大的被选中）
  if (!foundPlanet) {
    const sortedPlanets = [...AppState.planets].sort((a, b) => b.size - a.size);
    for (const planet of sortedPlanets) {
      if (planet.contains(AppState.mouseX, AppState.mouseY)) {
        foundPlanet = planet;
        break;
      }
    }
  }

  if (foundPlanet !== AppState.hoveredPlanet) {
    AppState.planets.forEach(p => p.hovered = false);
    if (foundPlanet && foundPlanet !== AppState.star) {
      foundPlanet.hovered = true;
      AppState.canvas.style.cursor = 'pointer';
    } else if (foundPlanet === AppState.star) {
      AppState.canvas.style.cursor = 'pointer';
    } else {
      AppState.canvas.style.cursor = 'grab';
    }
    AppState.hoveredPlanet = foundPlanet;

    // 更新右侧列表高亮
    if (foundPlanet && foundPlanet.indicator) {
      highlightIndicatorCard(foundPlanet.id);
    } else {
      highlightIndicatorCard(null);
    }
  }
}

function handleClick(e) {
  if (AppState.hoveredPlanet) {
    const planet = AppState.hoveredPlanet;
    openDetailModal(planet.indicator);
    AppState.selectedPlanet = planet;
    AppState.planets.forEach(p => p.selected = (p === planet));
  } else {
    // 点击空白，取消选择
    AppState.selectedPlanet = null;
    AppState.planets.forEach(p => p.selected = false);
    closeDetailModal();
  }
}

// ========== 年份切换 ==========
function switchYear(year) {
  AppState.year = year;

  // 更新按钮状态
  document.querySelectorAll('.year-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.year) === year);
  });

  // 更新所有行星的目标值
  AppState.planets.forEach(planet => {
    planet.setYear(year);
  });

  // 更新 UI
  renderIndicatorList();
  renderSummary();
  updateInsights();

  // 添加过渡动画效果 - 从中心扩散的涟漪
  AppState.ripples.push(new Ripple(AppState.centerX, AppState.centerY, '#ff4757'));
}

// ========== 主动画循环 ==========
function animate(currentTime) {
  const dt = Math.min(50, currentTime - AppState.lastTime);
  AppState.lastTime = currentTime;
  AppState.time += dt;

  const ctx = AppState.ctx;

  // ===== 清屏 =====
  ctx.fillStyle = 'rgba(5, 8, 26, 0.3)';
  ctx.fillRect(0, 0, AppState.width, AppState.height);

  // ===== 背景粒子 =====
  AppState.particles.forEach(p => {
    p.update(dt);
    p.render(ctx);
  });

  // ===== 更新和渲染涟漪 =====
  AppState.ripples.forEach(r => {
    r.update();
    r.render(ctx);
  });
  AppState.ripples = AppState.ripples.filter(r => !r.isDead());

  // ===== 更新行星 =====
  AppState.planets.forEach(planet => planet.update(dt));

  // ===== 更新恒星 =====
  if (AppState.star) AppState.star.update(dt);

  // ===== 渲染行星（先渲染远离中心的，再渲染靠近的，最后是恒星） =====
  const sortedByDistance = [...AppState.planets].sort((a, b) => {
    const distA = Math.sqrt(
      (a.position.x - AppState.centerX) ** 2 +
      (a.position.y - AppState.centerY) ** 2
    );
    const distB = Math.sqrt(
      (b.position.x - AppState.centerX) ** 2 +
      (b.position.y - AppState.centerY) ** 2
    );
    return distB - distA; // 远的先画
  });

  sortedByDistance.forEach(planet => planet.render(ctx));

  // ===== 最后渲染恒星（在最上层） =====
  if (AppState.star) {
    AppState.star.render(ctx);
  }

  // ===== 显示年份标签 =====
  ctx.fillStyle = 'rgba(255, 71, 87, 0.08)';
  ctx.font = 'bold 240px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(AppState.year, AppState.centerX, AppState.centerY + 280);

  if (AppState.predictMode) {
    ctx.fillStyle = 'rgba(255, 71, 87, 0.15)';
    ctx.font = 'bold 50px "Space Grotesk", sans-serif';
    ctx.fillText('预测模式 · 2026-2030', AppState.centerX, AppState.centerY + 360);
  }

  requestAnimationFrame(animate);
}

// ========== UI 渲染 ==========
function renderIndicatorList() {
  const container = document.getElementById('indicatorsList');
  const indicators = DataTools.getByYear(AppState.year);

  // 按增速排序
  const sorted = indicators
    .filter(i => !i.isCore)
    .sort((a, b) => (b.current.growth) - (a.current.growth));

  const html = sorted.map(ind => {
    const isPositive = ind.current.growth >= 0;
    const growthColor = isPositive ? '#ff9f43' : '#ff6b81';
    const categoryName = SICHUAN_DATA.categories[ind.category] || '其他';
    const highlight = AppState.selectedPlanet?.id === ind.id ? 'active' : '';

    return `
      <div class="indicator-card ${highlight}" data-id="${ind.id}" style="border-left: 3px solid ${ind.color}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px">
          <div style="flex: 1; min-width: 0">
            <div class="indicator-name" style="font-size: 12px; color: #e8e8e8; margin-bottom: 4px">${ind.name}</div>
            <div style="font-size: 10px; color: #7a7a9a">${categoryName} · ${ind.nameEn}</div>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: baseline">
          <div style="font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 600; color: #ffd700">
            ${formatNumber(ind.current.value)} <span style="font-size: 10px; color: #7a7a9a">${ind.unit}</span>
          </div>
          <div style="font-family: 'Space Grotesk', sans-serif; font-size: 11px; color: ${growthColor}; font-weight: 600">
            ${isPositive ? '↑' : '↓'} ${Math.abs(ind.current.growth)}%
          </div>
        </div>
      </div>
    `;
  }).join('');

  // ===== TOP4 投资小区卡片 =====
  const top4 = SICHUAN_DATA.TOP4_COMMUNITIES || [];
  const communityCards = top4.map(c => {
    const isAntiDrop = parseInt(c.declineFromPeak) >= -20;
    return `
      <div class="indicator-card" data-community="${c.id}" style="
        border-left: 3px solid #ffd700;
        background: linear-gradient(135deg, rgba(255, 215, 0, 0.08), rgba(255, 71, 87, 0.05));
      ">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px">
          <div style="flex: 1">
            <div style="font-size: 13px; color: #fff; font-weight: 700; margin-bottom: 3px">
              TOP${c.rank} · ${c.name}
            </div>
            <div style="font-size: 10px; color: #ffd700; letter-spacing: 0.05em">
              ${c.district}
            </div>
          </div>
          <div style="display: flex; flex-direction: column; align-items: flex-end">
            <div style="font-family: 'Space Grotesk'; font-size: 11px; font-weight: 700; color: #ffd700; padding: 3px 8px; border-radius: 4px; background: rgba(255,215,0,0.15)">
              ${c.score}分
            </div>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 11px; color: #a8b2d1">
          <div>现价：<span style="color: #fff; font-weight: 600">${c.price2025}</span></div>
          <div>峰值跌幅：<span style="color: ${isAntiDrop ? '#4fc3f7' : '#ff6b81'}; font-weight: 600">${c.declineFromPeak}</span></div>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 11px; color: #a8b2d1">
          <div>去化：<span style="color: #fff">${c.destockingCycle}</span></div>
          <div>租金回报：<span style="color: #fff">${c.rentalYield}</span></div>
        </div>
        <div style="margin-top: 10px; font-size: 10px; color: #7a7a9a; font-style: italic; padding-top: 8px; border-top: 1px solid rgba(255,215,0,0.15)">
          ${c.recommendedBudget}
        </div>
      </div>
    `;
  }).join('');

  const separatorHtml = top4.length > 0 ? `
    <div style="
      margin: 18px 4px 10px;
      padding: 10px 8px;
      text-align: center;
      font-size: 12px;
      font-weight: 700;
      color: #ffd700;
      letter-spacing: 0.15em;
      border-top: 1px dashed rgba(255, 215, 0, 0.3);
      border-bottom: 1px dashed rgba(255, 215, 0, 0.3);
    ">
      ★ 成都 TOP${top4.length} 最值得投资板块 ★
    </div>
    ${communityCards}
  ` : '';

  container.innerHTML = html + separatorHtml;

  // ===== 绑定指标卡片点击事件 =====
  container.querySelectorAll('.indicator-card[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      const indicator = SICHUAN_DATA.indicators.find(i => i.id === id);
      if (indicator) {
        openDetailModal(indicator);
        const planet = AppState.planets.find(p => p.id === id);
        AppState.selectedPlanet = planet;
        AppState.planets.forEach(p => p.selected = (p === planet));
      }
    });
  });

  // ===== 绑定 TOP4 投资小区点击事件 =====
  container.querySelectorAll('.indicator-card[data-community]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.community;
      const community = SICHUAN_DATA.TOP4_COMMUNITIES.find(c => c.id === id);
      if (community) {
        openCommunityModal(community);
      }
    });
  });

  document.getElementById('indicatorCount').textContent = sorted.length + top4.length;
}

function renderSummary() {
  const summary = DataTools.getSummary(AppState.year);
  const container = document.getElementById('statsGrid');

  container.innerHTML = summary.map(item => `
    <div class="stat-item">
      <div class="stat-label">${item.label}</div>
      <div class="stat-value" style="font-size: 18px">${item.value}</div>
      ${item.change !== null
        ? `<div class="stat-change ${item.positive ? 'positive' : 'negative'}" style="font-size: 11px; margin-top: 4px">
            ${item.change >= 0 ? '↑' : '↓'} ${Math.abs(item.change)}%
          </div>`
        : ''
      }
    </div>
  `).join('');
}

function updateInsights() {
  const insights = DataTools.generateInsights(AppState.year);
  const track = document.getElementById('insightsTrack');

  if (AppState.predictMode) {
    insights.push({
      type: 'positive',
      icon: '◆',
      title: 'AI 预测分析',
      body: `基于 ${AppState.year} 年数据，预计 2026-2030 年四川 GDP 复合增速 5.2%，到 2030 年有望突破 8.8 万亿元`
    });
    insights.push({
      type: 'positive',
      icon: '◆',
      title: 'AI 预测分析',
      body: `基于 ${AppState.year} 年数据，预计 2026-2030 年四川 GDP 复合增速 5.2%，到 2030 年有望突破 8.8 万亿元`
    });
  }

  track.innerHTML = insights.map(insight => `
    <div class="insight-card">
      <div class="insight-icon ${insight.type}">${insight.icon}</div>
      <div class="insight-text">
        <div class="insight-title">${insight.title}</div>
        <div class="insight-body">${insight.body}</div>
      </div>
    </div>
  `).join('');
}

function highlightIndicatorCard(id) {
  document.querySelectorAll('.indicator-card').forEach(card => {
    if (id) {
      card.classList.toggle('active', card.dataset.id === id);
    } else {
      card.classList.remove('active');
    }
  });
}

// ========== 详情弹窗 ==========
function openDetailModal(indicator) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('detailContent');

  const yearData = indicator.values[AppState.year];
  const history = DataTools.getHistory(indicator.id, [2021, 2022, 2023, 2024, 2025]);
  const predictions = AppState.predictMode ? DataTools.predictLinear(indicator.id) : [];

  // 生成迷你折线图 SVG
  const allData = AppState.predictMode ? [...history, ...predictions] : history;
  const values = allData.map(d => d.value);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);
  const range = maxVal - minVal || 1;

  const chartWidth = 440;
  const chartHeight = 100;
  const padding = 10;
  const innerWidth = chartWidth - padding * 2;
  const innerHeight = chartHeight - padding * 2;

  const points = allData.map((d, idx) => {
    const x = padding + (idx / (allData.length - 1)) * innerWidth;
    const y = padding + (1 - (d.value - minVal) / range) * innerHeight;
    const isPrediction = idx >= history.length;
    return { x, y, year: d.year, value: d.value, isPrediction };
  });

  const linePath = points.map((p, i) =>
    `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  ).join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z`;

  // 预测线（虚线）
  const predictPath = points.slice(history.length - 1).map((p, i, arr) =>
    `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  ).join(' ');

  const isPositive = yearData.growth >= 0;

  content.innerHTML = `
    <div class="detail-header" style="display: flex; align-items: center; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 24px">
      <div class="detail-header-icon" style="width: 56px; height: 56px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, ${lightenColor(indicator.color, 30)}, ${indicator.color}, ${darkenColor(indicator.color, 20)}); box-shadow: 0 0 30px ${indicator.color}40; display: flex; align-items: center; justify-content: center; flex-shrink: 0">
        <div style="width: 20px; height: 20px; background: white; border-radius: 50%"></div>
      </div>
      <div style="flex: 1">
        <div style="font-size: 22px; font-weight: 700; color: #f0e6d2; margin-bottom: 4px">${indicator.name}</div>
        <div style="font-size: 12px; color: #7a7a9a; letter-spacing: 0.1em">${indicator.nameEn} · ${SICHUAN_DATA.categories[indicator.category] || ''}</div>
      </div>
    </div>

    <div class="detail-big-value" style="padding: 24px 0; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 24px">
      <div style="font-family: 'Space Grotesk', sans-serif; font-size: 56px; font-weight: 700; background: linear-gradient(135deg, #ffd700, #ffb347); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1">
        ${formatNumber(yearData.value)}
      </div>
      <div style="font-size: 16px; color: #7a7a9a; margin-left: 6px">${indicator.unit}</div>
      <div style="margin-top: 16px; font-size: 14px; font-weight: 600; color: ${isPositive ? '#4fc3f7' : '#ff6b6b'}">
        ${AppState.year} 年同比 ${isPositive ? '增长' : '下降'} ${Math.abs(yearData.growth)}%
      </div>
    </div>

    <div style="margin-bottom: 24px">
      <div style="font-size: 12px; color: #7a7a9a; margin-bottom: 12px; letter-spacing: 0.1em">历史趋势 ${AppState.predictMode ? '· 含 AI 预测' : ''}</div>
      <svg viewBox="0 0 ${chartWidth} ${chartHeight}" style="width: 100%; height: 120px; background: rgba(0,0,0,0.2); border-radius: 12px; padding: 8px">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${indicator.color}" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="${indicator.color}" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#areaGradient)" />
        <path d="${linePath}" stroke="${indicator.color}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${AppState.predictMode ? `<path d="${predictPath}" stroke="#4fc3f7" stroke-width="2" fill="none" stroke-dasharray="6,4" stroke-linecap="round"/>` : ''}
        ${points.map((p, idx) => `
          <circle cx="${p.x}" cy="${p.y}" r="${idx === points.length - 1 ? 5 : 3}"
            fill="${p.isPrediction ? '#4fc3f7' : indicator.color}"
            stroke="rgba(10, 14, 39, 1)" stroke-width="2"/>
          <text x="${p.x}" y="${chartHeight - 2}" font-size="10" fill="#7a7a9a" text-anchor="middle" font-family="Space Grotesk">${p.year}</text>
        `).join('')}
      </svg>
    </div>

    ${AppState.predictMode && predictions.length > 0 ? `
      <div style="margin-bottom: 24px; padding: 16px; background: rgba(79, 195, 247, 0.08); border: 1px solid rgba(79, 195, 247, 0.2); border-radius: 12px">
        <div style="font-size: 12px; color: #4fc3f7; margin-bottom: 12px; letter-spacing: 0.1em; font-weight: 600">AI 预测 · 2026-2030</div>
        ${predictions.map(p => `
          <div style="display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed rgba(79, 195, 247, 0.1); font-size: 12px">
            <span style="color: #a8b2d1; font-family: 'Space Grotesk'">${p.year} 年预测</span>
            <span style="color: #ffd700; font-family: 'Space Grotesk'; font-weight: 600">
              ${formatNumber(p.value)} ${indicator.unit} · ${p.growth >= 0 ? '+' : ''}${p.growth.toFixed(1)}%
            </span>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="detail-insight" style="padding: 16px; background: rgba(255, 215, 0, 0.08); border-left: 3px solid #ffd700; border-radius: 8px; font-size: 13px; line-height: 1.6; color: #a8b2d1">
      <div style="font-weight: 600; color: #ffd700; margin-bottom: 8px">战略解读</div>
      ${indicator.insight}
      <br/><br/>
      ${indicator.futureOutlook}
    </div>
  `;

  modal.style.display = 'flex';
  modal.style.animation = 'fadeIn 0.3s ease';
}

function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.style.display = 'none';
  }
  AppState.selectedPlanet = null;
  AppState.planets.forEach(p => p.selected = false);
}

// ========== 打开投资小区详情弹窗 ==========
function openCommunityModal(community) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('detailContent');

  const years = community.priceHistory.map(p => p.year);
  const prices = community.priceHistory.map(p => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = maxPrice - minPrice || 1;

  // 生成 SVG 价格曲线
  const chartWidth = 440;
  const chartHeight = 120;
  const padding = 20;
  const innerWidth = chartWidth - padding * 2;
  const innerHeight = chartHeight - padding * 2;

  const pathD = prices.map((price, i) => {
    const x = padding + (i / (prices.length - 1)) * innerWidth;
    const y = padding + (1 - (price - minPrice) / range) * innerHeight;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const areaPath = `${pathD} L ${padding + innerWidth} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`;

  const pointLabels = prices.map((price, i) => {
    const x = padding + (i / (prices.length - 1)) * innerWidth;
    const y = padding + (1 - (price - minPrice) / range) * innerHeight;
    return `
      <circle cx="${x}" cy="${y}" r="5" fill="#ffd700" stroke="rgba(10,14,39,0.8)" stroke-width="2"/>
      <text x="${x}" y="${y - 12}" font-size="11" fill="#fff" text-anchor="middle" font-family="Space Grotesk" font-weight="600">¥${(price/10000).toFixed(2)}万</text>
      <text x="${x}" y="${chartHeight - 5}" font-size="9" fill="#7a7a9a" text-anchor="middle" font-family="Space Grotesk">${years[i]}</text>
    `;
  }).join('');

  const recentTxHtml = (community.recentTransactions || []).length > 0
    ? `
    <div style="margin-bottom: 20px">
      <div style="font-size: 12px; font-weight: 600; color: #7a7a9a; margin-bottom: 12px; letter-spacing: 0.1em">近期真实成交案例（来源：安居客/房天下）</div>
      <div style="display: flex; flex-direction: column; gap: 8px">
        ${(community.recentTransactions || []).map(tx => `
          <div style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(0,0,0,0.2);
            padding: 10px 14px;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,0.06);
          ">
            <div style="display: flex; gap: 16px; align-items: center">
              <span style="font-size: 12px; color: #a8b2d1">${tx.area}</span>
              <span style="font-size: 11px; color: #7a7a9a">${tx.layout}</span>
              <span style="font-size: 10px; color: #555; background: rgba(255,255,255,0.06); padding: 2px 6px; border-radius: 4px">${tx.floor}</span>
            </div>
            <div style="text-align: right">
              <span style="font-size: 14px; font-weight: 700; color: #fff; font-family: 'Space Grotesk'">${tx.price}</span>
              <span style="font-size: 10px; color: #ffd700; margin-left: 8px">${tx.unitPrice}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`
    : '';

  content.innerHTML = `
    <div class="detail-header" style="display: flex; align-items: center; gap: 16px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 20px">
      <div style="
        width: 56px; height: 56px; border-radius: 14px;
        background: linear-gradient(135deg, rgba(255,215,0,0.3), rgba(255,71,87,0.2));
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; border: 1px solid rgba(255,215,0,0.3);
      ">
        <div style="font-size: 22px; font-weight: 700; color: #ffd700; font-family: 'Space Grotesk'">${community.rank}</div>
      </div>
      <div style="flex: 1">
        <div style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px">${community.name}</div>
        <div style="font-size: 11px; color: #a8b2d1; letter-spacing: 0.1em; margin-bottom: 4px">${community.district}</div>
        <div style="font-size: 11px; color: #555">${community.address || ''}</div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px">
        <span style="background: rgba(255,215,0,0.15); color: #ffd700; padding: 5px 12px; border-radius: 12px; font-size: 11px; font-weight: 700">综合评分 ${community.score}</span>
        <span style="font-size: 10px; color: #555">${community.developer || ''}</span>
        <span style="font-size: 10px; color: #555">${community.buildYear ? '建成 ' + community.buildYear + '年' : ''}</span>
      </div>
    </div>

    <div style="margin-bottom: 16px">
      <div style="font-size: 12px; font-weight: 600; color: #7a7a9a; margin-bottom: 12px; letter-spacing: 0.1em">核心数据 · ${AppState.year}</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255,215,0,0.15)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">当前价格区间</div>
          <div style="font-size: 16px; font-weight: 700; color: #ffd700; font-family: 'Space Grotesk'">${community.price2025}</div>
        </div>
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255,71,87,0.2)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">较2021年峰值</div>
          <div style="font-size: 16px; font-weight: 700; color: #ff6b81; font-family: 'Space Grotesk'">${community.declineFromPeak}</div>
        </div>
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(79,195,247,0.15)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">月均成交量</div>
          <div style="font-size: 16px; font-weight: 700; color: #4fc3f7; font-family: 'Space Grotesk'">${community.monthlySales || '—'}</div>
        </div>
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(255,159,67,0.15)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">去化周期</div>
          <div style="font-size: 16px; font-weight: 700; color: #ff9f43; font-family: 'Space Grotesk'">${community.destockingCycle}</div>
        </div>
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(124,237,159,0.15)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">租金回报率</div>
          <div style="font-size: 16px; font-weight: 700; color: #7bed9f; font-family: 'Space Grotesk'">${community.rentalYield || '—'}</div>
        </div>
        <div style="background: rgba(0,0,0,0.25); padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(162,155,254,0.15)">
          <div style="font-size: 9px; color: #7a7a9a; margin-bottom: 4px; letter-spacing: 0.08em">2021年峰值</div>
          <div style="font-size: 16px; font-weight: 700; color: #a29bfe; font-family: 'Space Grotesk'">${community.pricePeak2021}</div>
        </div>
      </div>
    </div>

    ${recentTxHtml}

    <div style="margin-bottom: 16px">
      <div style="font-size: 12px; font-weight: 600; color: #7a7a9a; margin-bottom: 10px; letter-spacing: 0.1em">成交均价走势 · ${years[0]}-${years[years.length-1]}（元/㎡）</div>
      <div style="background: rgba(0,0,0,0.25); border-radius: 12px; padding: 12px; border: 1px solid rgba(255,255,255,0.06)">
        <svg viewBox="0 0 ${chartWidth} ${chartHeight}" style="width: 100%; height: 130px">
          <defs>
            <linearGradient id="communityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffd700" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#ffd700" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <path d="${areaPath}" fill="url(#communityGradient)"/>
          <path d="${pathD}" fill="none" stroke="#ffd700" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
          ${pointLabels}
        </svg>
        <div style="display: flex; justify-content: space-between; margin-top: 8px">
          <span style="font-size: 10px; color: #555">数据来源：安居客 / 房天下 / 58同城</span>
          <span style="font-size: 10px; color: #ff6b81">均价：¥${(community.avgTransactionPrice/10000).toFixed(2)}万/㎡</span>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 16px">
      <div style="font-size: 12px; font-weight: 600; color: #7a7a9a; margin-bottom: 10px; letter-spacing: 0.1em">核心亮点</div>
      <div style="display: flex; flex-direction: column; gap: 7px">
        ${(community.highlights || []).map(h => `
          <div style="display: flex; align-items: flex-start; gap: 10px; background: rgba(255,215,0,0.04); padding: 9px 13px; border-radius: 8px; border-left: 2px solid rgba(255,215,0,0.5)">
            <span style="color: #ffd700; font-size: 13px; line-height: 1; margin-top: 1px; flex-shrink: 0">✓</span>
            <span style="font-size: 12px; color: #d0d4e8; line-height: 1.5">${h}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom: 14px; padding: 14px; background: linear-gradient(135deg, rgba(79,195,247,0.07), rgba(255,215,0,0.04)); border-radius: 12px; border: 1px solid rgba(79,195,247,0.18)">
      <div style="font-size: 11px; font-weight: 700; color: #4fc3f7; margin-bottom: 8px; letter-spacing: 0.08em">投资逻辑分析</div>
      <div style="font-size: 12px; color: #d0d4e8; line-height: 1.7">${community.investmentLogic || ''}</div>
    </div>

    <div style="margin-bottom: 14px; padding: 14px; background: linear-gradient(135deg, rgba(255,71,87,0.07), rgba(255,107,129,0.04)); border-radius: 12px; border: 1px solid rgba(255,71,87,0.18)">
      <div style="font-size: 11px; font-weight: 700; color: #ff6b81; margin-bottom: 8px; letter-spacing: 0.08em">风险提示</div>
      <div style="font-size: 12px; color: #d0d4e8; line-height: 1.6">${community.riskAlert || ''}</div>
    </div>

    <div style="padding: 14px; background: rgba(255,215,0,0.06); border-radius: 12px; border: 1px solid rgba(255,215,0,0.2); text-align: center">
      <div style="font-size: 11px; color: #7a7a9a; margin-bottom: 6px; letter-spacing: 0.08em">推荐预算范围</div>
      <div style="font-size: 16px; font-weight: 700; color: #ffd700; font-family: 'Space Grotesk'">${community.recommendedBudget || ''}</div>
    </div>
  `;

  modal.style.display = 'flex';
  modal.style.animation = 'fadeIn 0.3s ease';
}

// ========== 绑定关闭按钮 ==========
document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('closeDetail');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeDetailModal);
  }

  // 点击蒙层关闭
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDetailModal();
    });
  }

  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetailModal();
  });
});

// ========== 启动应用 ==========
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initGravityField();
    initTabs();
    renderDataTable();
    renderCommunities();
    renderWuhanYGS100();
    initInvestFilter();
  });
} else {
  initGravityField();
  initTabs();
  renderDataTable();
  renderCommunities();
  renderWuhanYGS100();
  initInvestFilter();
}

// ============================================================
// Tab 切换系统（更新：加入武汉阳光100 Tab）
// ============================================================
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const mainArea = document.getElementById('tab-field');
  const tableArea = document.getElementById('tab-table');
  const communitiesArea = document.getElementById('tab-communities');
  const wuhanArea = document.getElementById('tab-wuhan-ygs100');
  const investArea = document.getElementById('tab-invest');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      mainArea.style.display = 'none';
      tableArea.style.display = 'none';
      communitiesArea.style.display = 'none';
      if (wuhanArea) wuhanArea.style.display = 'none';
      if (investArea) investArea.style.display = 'none';

      if (target === 'field') mainArea.style.display = 'flex';
      if (target === 'table') { tableArea.style.display = 'block'; if (typeof renderDataTable === 'function') renderDataTable(); }
      if (target === 'communities') { communitiesArea.style.display = 'block'; if (typeof renderCommunities === 'function') renderCommunities(); }
      if (target === 'wuhan-ygs100') {
        if (wuhanArea) wuhanArea.style.display = 'block';
        if (typeof renderWuhanYGS100 === 'function') renderWuhanYGS100();
      }
      if (target === 'invest') {
        if (investArea) investArea.style.display = 'block';
        if (typeof initInvestFilter === 'function') initInvestFilter();
      }
    });
  });
}

// ============================================================
// Tab 2: 数据需求表 - 按分类分组 29 个指标
// ============================================================
function renderDataTable() {
  const container = document.getElementById('dataTableContainer');
  if (!container) return;

  // 分类 + 颜色配置
  const CATEGORIES = [
    {
      key: 'core',
      title: '核心指标 · 房地产开发投资',
      color: '#ff4757',
      ids: ['realEstate']
    },
    {
      key: 'land',
      title: '土地市场',
      color: '#ff9f43',
      ids: ['landPrice', 'landTransaction', 'landFinance']
    },
    {
      key: 'funding',
      title: '融资环境',
      color: '#fd79a8',
      ids: ['mortgageRate', 'devFinancing', 'trustFinancing']
    },
    {
      key: 'materials',
      title: '建材产业链',
      color: '#a55eea',
      ids: ['steelOutput', 'cementConsumption', 'glassOutput', 'homeApplianceSales']
    },
    {
      key: 'demand',
      title: '住房需求',
      color: '#00d2d3',
      ids: ['housingInventory', 'newHomeSales', 'newHomePrice', 'chengduHousing',
            'urbanPopulation', 'urbanizationRate', 'chengduHousingPriceIndex',
            'secondHandVolume', 'secondHandPrice', 'secondHandInventory',
            'secondHandCycle', 'secondHandDiscount']
    },
    {
      key: 'finance',
      title: '地方财政',
      color: '#26de81',
      ids: ['govLandRevenue']
    },
    {
      key: 'macro',
      title: '宏观经济',
      color: '#70a1ff',
      ids: ['gdp', 'fixedAssetInvestment', 'constructionIndustry', 'socialRetail', 'chongqiushu']
    }
  ];

  // 抓取/手动更新频率表
  const UPDATE_FREQ = {
    realEstate: '年度', landPrice: '月度', landTransaction: '月度', landFinance: '季度',
    mortgageRate: '月度', devFinancing: '季度', trustFinancing: '季度',
    steelOutput: '月度', cementConsumption: '月度', glassOutput: '月度', homeApplianceSales: '月度',
    housingInventory: '月度', newHomeSales: '月度', newHomePrice: '月度',
    chengduHousing: '月度', urbanPopulation: '年度', urbanizationRate: '年度',
    chengduHousingPriceIndex: '月度', secondHandVolume: '每日', secondHandPrice: '每日',
    secondHandInventory: '每日', secondHandCycle: '每日', secondHandDiscount: '每日',
    govLandRevenue: '季度', gdp: '季度', fixedAssetInvestment: '月度',
    constructionIndustry: '季度', socialRetail: '月度', chongqiushu: '年度'
  };

  // 抓取优先级
  const PRIORITY = {
    realEstate: 'P0', landPrice: 'P0', landTransaction: 'P0', landFinance: 'P0',
    mortgageRate: 'P1', devFinancing: 'P1', trustFinancing: 'P2',
    steelOutput: 'P1', cementConsumption: 'P1', glassOutput: 'P2', homeApplianceSales: 'P2',
    housingInventory: 'P0', newHomeSales: 'P0', newHomePrice: 'P0',
    chengduHousing: 'P0', urbanPopulation: 'P0', urbanizationRate: 'P1',
    chengduHousingPriceIndex: 'P0', secondHandVolume: 'P0', secondHandPrice: 'P0',
    secondHandInventory: 'P0', secondHandCycle: 'P0', secondHandDiscount: 'P1',
    govLandRevenue: 'P1', gdp: 'P0', fixedAssetInvestment: 'P1',
    constructionIndustry: 'P1', socialRetail: 'P2', chongqiushu: 'P2'
  };

  const DATA_SOURCES = {
    realEstate: '四川省统计局', landPrice: '四川省自然资源厅', landTransaction: '中国土地市场网',
    landFinance: '四川省财政厅', mortgageRate: '中国人民银行成都分行', devFinancing: '人行成都分行',
    trustFinancing: '中国信托业协会', steelOutput: '四川省统计局', cementConsumption: '中国水泥协会四川分会',
    glassOutput: '四川省统计局', homeApplianceSales: '中国家电协会',
    housingInventory: '四川省统计局 · 70城房价统计', newHomeSales: '四川省统计局',
    newHomePrice: '国家统计局 · 70城房价指数', chengduHousing: '成都市自然资源局 · 安居客',
    urbanPopulation: '四川省统计局 · 人口抽样调查', urbanizationRate: '人口普查数据',
    chengduHousingPriceIndex: '国家统计局成都调查队', secondHandVolume: '安居客 · 贝壳找房',
    secondHandPrice: '安居客 · 房天下', secondHandInventory: '安居客 · 贝壳找房',
    secondHandCycle: '挂牌量/月成交量（推算）', secondHandDiscount: '挂牌价/成交价分析',
    govLandRevenue: '四川省财政厅', gdp: '四川省统计局 · 统计公报',
    fixedAssetInvestment: '四川省统计局', constructionIndustry: '四川省统计局',
    socialRetail: '四川省统计局 · 商务厅', chongqiushu: '住建厅 · 行业协会'
  };

  let html = '';

  CATEGORIES.forEach(cat => {
    const indicators = cat.ids
      .map(id => window.INDICATOR_MAP?.[id] || null)
      .filter(Boolean);

    // 如果没 map，直接查找 data
    if (!indicators.length && window.INDICATORS) {
      indicators.push(...cat.ids.map(id => window.INDICATORS.find(i => i.id === id)).filter(Boolean));
    }
    // fallback: 直接用 data.js 中的指标
    let list = indicators;
    if (!list.length && window.SICHUAN_DATA?.INDICATORS) {
      list = cat.ids.map(id => window.SICHUAN_DATA.INDICATORS.find(i => i.id === id)).filter(Boolean);
    }
    if (!list.length && window.DataTools) {
      list = cat.ids; // 先用 id 列表展示
    }

    html += `
      <section class="category-section">
        <div class="category-title">
          <span class="category-color" style="color:${cat.color}; background:${cat.color}"></span>
          <h3>${cat.title}</h3>
          <span class="category-count">${cat.ids.length} 项指标</span>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>指标 ID</th>
              <th>中文名称</th>
              <th>单位</th>
              <th>最新值</th>
              <th>同比</th>
              <th>数据来源</th>
              <th>更新频率</th>
              <th>优先级</th>
            </tr>
          </thead>
          <tbody>
            ${cat.ids.map(id => {
              const ind = getIndicatorById(id);
              const year = 2025;
              const val = ind?.values?.[year];
              const value = val?.value !== undefined ? val.value : '—';
              const growth = val?.growth !== undefined ? val.growth : null;
              const name = ind?.name || id;
              const unit = ind?.unit || '—';

              let growthHtml = '—';
              if (growth !== null && growth !== undefined && !isNaN(growth)) {
                const cls = growth > 0 ? 'pos' : growth < 0 ? 'neg' : 'zero';
                const sign = growth > 0 ? '+' : '';
                growthHtml = `<span class="ind-growth ${cls}">${sign}${Number(growth).toFixed(1)}%</span>`;
              }

              const priority = PRIORITY[id] || 'P2';
              return `
                <tr>
                  <td><span class="ind-id">${id}</span></td>
                  <td class="ind-name">${name}</td>
                  <td><span class="ind-unit">${unit}</span></td>
                  <td><span class="ind-value">${typeof value === 'number' ? value.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : value}</span></td>
                  <td>${growthHtml}</td>
                  <td><span class="ind-source">${DATA_SOURCES[id] || '四川省统计局'}</span></td>
                  <td><span class="ind-freq">${UPDATE_FREQ[id] || '年度'}</span></td>
                  <td><span class="priority-badge priority-${priority}">${priority}</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </section>
    `;
  });

  // 汇总信息
  const total = CATEGORIES.reduce((sum, c) => sum + c.ids.length, 0);
  const p0 = Object.values(PRIORITY).filter(p => p === 'P0').length;

  html += `
    <section class="category-section" style="text-align:center">
      <div class="category-title" style="justify-content:center; border:none; padding:0">
        <h3 style="text-align:center">📊 指标汇总</h3>
      </div>
      <p style="font-size:13px; color:#a8b2d1; line-height:1.8; margin-top:16px">
        总计 <strong style="color:#ffd700">${total}</strong> 项指标 ·
        核心必抓 <strong style="color:#ff6b81">${p0}</strong> 项（P0） ·
        一般跟踪 <strong style="color:#ff9f43">${Object.values(PRIORITY).filter(p => p === 'P1').length}</strong> 项（P1） ·
        参考 <strong style="color:#70a1ff">${Object.values(PRIORITY).filter(p => p === 'P2').length}</strong> 项（P2）
      </p>
    </section>
  `;

  container.innerHTML = html;
}

function getIndicatorById(id) {
  // 多种查找路径
  if (window.SICHUAN_DATA?.INDICATORS) {
    const ind = window.SICHUAN_DATA.INDICATORS.find(i => i.id === id);
    if (ind) return ind;
  }
  if (window.INDICATORS) {
    const ind = window.INDICATORS.find(i => i.id === id);
    if (ind) return ind;
  }
  if (typeof SICHUAN_DATA !== 'undefined' && SICHUAN_DATA?.INDICATORS) {
    return SICHUAN_DATA.INDICATORS.find(i => i.id === id);
  }
  return null;
}

// ============================================================
// Tab 3: TOP4 投资小区 - 网格卡片
// ============================================================
function renderCommunities() {
  const container = document.getElementById('communitiesGrid');
  if (!container) return;

  let communities = window.SICHUAN_DATA?.TOP4_COMMUNITIES
    || (typeof SICHUAN_DATA !== 'undefined' && SICHUAN_DATA?.TOP4_COMMUNITIES)
    || window.TOP4_COMMUNITIES
    || [];

  if (!communities.length) {
    container.innerHTML = '<p style="text-align:center; color:#a8b2d1">暂无小区数据</p>';
    return;
  }

  const html = communities.map(community => {
    const prices = community.priceHistory || [];
    const maxPrice = Math.max(...prices.map(p => p.price));

    const chartBars = prices.map((p, idx) => {
      const h = (p.price / maxPrice) * 100;
      const isDecline = idx > 0 && p.price < prices[idx - 1].price;
      return `
        <div class="chart-bar-col">
          <div class="chart-bar-value">¥${(p.price / 10000).toFixed(1)}万</div>
          <div class="chart-bar-fill ${isDecline ? 'decline' : ''}" style="height:${Math.max(8, h * 0.75)}px"></div>
          <div class="chart-bar-year">${p.year}</div>
        </div>
      `;
    }).join('');

    const highlights = (community.highlights || []).slice(0, 6).map(h => `
      <div class="highlight-row">
        <span class="highlight-icon">✓</span>
        <span>${h}</span>
      </div>
    `).join('');

    return `
      <div class="community-card" onclick='openCommunityModal(${JSON.stringify(community).replace(/'/g, "&apos;")})'>
        <div class="community-header">
          <div style="display:flex; gap:14px; align-items:flex-start; flex:1">
            <div class="community-rank">${community.rank}</div>
            <div class="community-info">
              <div class="community-name">${community.name}</div>
              <div class="community-district">${community.district}</div>
              <div class="community-address">${community.address || ''}</div>
            </div>
          </div>
          <div class="community-score">
            <span class="community-score-label">综合评分</span>
            <span class="community-score-value">${community.score}</span>
          </div>
        </div>

        <div class="community-data">
          <div class="data-cell">
            <span class="data-cell-label">当前单价</span>
            <span class="data-cell-value">${community.price2025}</span>
          </div>
          <div class="data-cell">
            <span class="data-cell-label">较峰值跌幅</span>
            <span class="data-cell-value" style="color:#ff6b81">${community.declineFromPeak || '-22%'}</span>
          </div>
          <div class="data-cell">
            <span class="data-cell-label">月成交量</span>
            <span class="data-cell-value">${community.monthlySales || '—'}</span>
          </div>
          <div class="data-cell">
            <span class="data-cell-label">去化周期</span>
            <span class="data-cell-value small">${community.destockingCycle || '—'}</span>
          </div>
        </div>

        <div class="community-chart">
          <div class="community-chart-title">价格走势 · 2021-2025（元/㎡）</div>
          <div class="chart-bar">
            ${chartBars}
          </div>
        </div>

        <div class="community-highlights">
          ${highlights}
        </div>

        <div class="community-logic">
          <span class="community-logic-label">💡 投资逻辑</span>
          ${community.investmentLogic || ''}
        </div>

        <div class="community-risk">
          <span class="community-risk-label">⚠ 风险提示</span>
          ${community.riskAlert || ''}
        </div>

        <div class="community-budget">
          <div class="community-budget-label">💰 推荐预算范围</div>
          <div class="community-budget-value">${community.recommendedBudget || ''}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

// ============================================================
// Tab 4: 武汉 阳光100大湖第 · 完整成交分析
// ============================================================
function renderWuhanYGS100() {
  const data = window.WUHAN_YGS100 || (typeof WUHAN_YGS100 !== 'undefined' ? WUHAN_YGS100 : null);
  if (!data) { console.warn('未找到 WUHAN_YGS100 数据'); return; }

  const updatedEl = document.getElementById('wuhan-updated');
  if (updatedEl) updatedEl.textContent = data.latestSnapshot.updatedAt || '2026-06-19 08:00';

  renderWuhanSnapshot(data);
  renderWuhanMonthlyChart(data);
  renderWuhanDeals(data);
  renderWuhanPeak(data);
  renderWuhanNeighborhood(data);
  renderWuhanAnalysis(data);
}

function renderWuhanSnapshot(data) {
  const s = data.latestSnapshot;
  const avgOfTwo = Math.round((s.listPriceAnjuke + s.listPriceFang) / 2);
  document.getElementById('wuhan-snapshot').innerHTML = `
    <div class="snapshot-grid">
      <div class="snapshot-card hot">
        <div class="snapshot-label">当前挂牌均价</div>
        <div class="snapshot-value">¥ ${avgOfTwo.toLocaleString()}</div>
        <div class="snapshot-sub">元/㎡（安居客+房天下均值）</div>
      </div>
      <div class="snapshot-card">
        <div class="snapshot-label">房天下挂牌</div>
        <div class="snapshot-value">¥ ${s.listPriceFang.toLocaleString()}</div>
        <div class="snapshot-sub">元/㎡</div>
      </div>
      <div class="snapshot-card">
        <div class="snapshot-label">安居客挂牌</div>
        <div class="snapshot-value">¥ ${s.listPriceAnjuke.toLocaleString()}</div>
        <div class="snapshot-sub">元/㎡</div>
      </div>
      <div class="snapshot-card">
        <div class="snapshot-label">链家参考价</div>
        <div class="snapshot-value">¥ ${s.listPriceLianjia.toLocaleString()}</div>
        <div class="snapshot-sub">元/㎡（含精装优质房源）</div>
      </div>
      <div class="snapshot-card warning">
        <div class="snapshot-label">在售挂牌房源</div>
        <div class="snapshot-value">${s.forSaleCount} 套</div>
        <div class="snapshot-sub">链家 ${s.forSaleCountLianjia} 套在售</div>
      </div>
      <div class="snapshot-card">
        <div class="snapshot-label">月均成交量</div>
        <div class="snapshot-value">${s.monthlySales} 套</div>
        <div class="snapshot-sub">交易活跃度：${s.transactionHeat}</div>
      </div>
      <div class="snapshot-card danger">
        <div class="snapshot-label">去化周期</div>
        <div class="snapshot-value">${s.destockMonths} 个月</div>
        <div class="snapshot-sub">挂牌 ${s.forSaleCount} ÷ 月均 ${s.monthlySales} 套</div>
      </div>
      <div class="snapshot-card">
        <div class="snapshot-label">在租房源</div>
        <div class="snapshot-value">${s.forRent} 套</div>
        <div class="snapshot-sub">历史累计成交约 ${s.historySold} 套</div>
      </div>
    </div>

    <div class="community-basic-info">
      <div style="grid-column: 1 / -1; font-size: 14px; font-weight: 700; color: #ffd700; margin-bottom: 6px;">📋 小区基础信息</div>
      <div class="basic-item"><span class="basic-label">位置</span><span>${data.district}</span></div>
      <div class="basic-item"><span class="basic-label">地址</span><span>${data.address}</span></div>
      <div class="basic-item"><span class="basic-label">开发商</span><span>${data.developer}</span></div>
      <div class="basic-item"><span class="basic-label">物业</span><span>${data.property}</span></div>
      <div class="basic-item"><span class="basic-label">物业费</span><span>${data.fee}</span></div>
      <div class="basic-item"><span class="basic-label">建成年份</span><span>${data.buildYear}</span></div>
      <div class="basic-item"><span class="basic-label">总户数</span><span>${data.totalHouses}</span></div>
      <div class="basic-item"><span class="basic-label">楼栋数</span><span>${data.buildings}</span></div>
      <div class="basic-item"><span class="basic-label">建筑面积</span><span>${data.totalArea}</span></div>
      <div class="basic-item"><span class="basic-label">绿化率</span><span>${data.greenRate}</span></div>
      <div class="basic-item"><span class="basic-label">容积率</span><span>${data.floorAreaRatio}</span></div>
      <div class="basic-item"><span class="basic-label">车位</span><span style="color:#ff6b81">${data.parking}</span></div>
      <div class="basic-item"><span class="basic-label">公交</span><span>${data.busRoute}</span></div>
      <div class="basic-item"><span class="basic-label">最近地铁</span><span>${data.nearestMetro}</span></div>
    </div>
  `;
}

function renderWuhanMonthlyChart(data) {
  const months = data.monthlyData;
  const maxDeals = Math.max(...months.map(m => m.deals));
  const prices = months.map(m => m.avgPrice);
  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);

  const bars = months.map((m, idx) => {
    const dealHeight = (m.deals / maxDeals) * 100;
    const priceNorm = ((m.avgPrice - minPrice * 0.95) / (maxPrice - minPrice * 0.95)) * 100;
    const prevPrice = idx > 0 ? months[idx - 1].avgPrice : m.avgPrice;
    const priceDelta = ((m.avgPrice - prevPrice) / prevPrice * 100);
    const color = priceDelta >= 0 ? '#ff9f43' : '#ff6b81';
    const arrow = priceDelta >= 0 ? '▲' : '▼';

    return `
      <div class="month-col">
        <div class="month-values">
          <span class="month-deal-val">${m.deals}套</span>
          <span class="month-price-val">¥${m.avgPrice.toLocaleString()}</span>
        </div>
        <div class="month-bars">
          <div class="bar-deal" style="height:${dealHeight}%"></div>
          <div class="bar-price" style="height:${Math.max(8, priceNorm)}%; background: linear-gradient(180deg, ${color}, ${color}99);"></div>
        </div>
        <div class="month-label">${m.month.split('-')[1]}月</div>
        <div class="month-delta" style="color:${color}">${arrow}${Math.abs(priceDelta).toFixed(1)}%</div>
      </div>
    `;
  }).join('');

  document.getElementById('wuhan-monthly-chart').innerHTML = `
    <div class="chart-legend">
      <span class="legend-item"><span class="legend-dot" style="background:#4fc3f7"></span>成交量</span>
      <span class="legend-item"><span class="legend-dot" style="background:#ff9f43"></span>成交均价</span>
    </div>
    <div class="month-chart-grid">${bars}</div>
  `;

  const totalDeals = months.reduce((s, m) => s + m.deals, 0);
  const avgPrice12 = Math.round(prices.reduce((s, p) => s + p, 0) / prices.length);
  const priceChange12 = ((months[months.length - 1].avgPrice - months[0].avgPrice) / months[0].avgPrice * 100).toFixed(1);

  document.getElementById('wuhan-chart-summary').innerHTML = `
    <div class="chart-stats">
      <div class="stat-item"><span class="stat-label">过去 12 个月累计成交</span><span class="stat-value">${totalDeals} 套</span></div>
      <div class="stat-item"><span class="stat-label">12 个月均价均值</span><span class="stat-value">¥ ${avgPrice12.toLocaleString()}/㎡</span></div>
      <div class="stat-item ${priceChange12 < 0 ? 'neg' : 'pos'}"><span class="stat-label">12 个月价格变化</span><span class="stat-value">${priceChange12 > 0 ? '+' : ''}${priceChange12}%</span></div>
      <div class="stat-item"><span class="stat-label">月均成交</span><span class="stat-value">${(totalDeals / months.length).toFixed(1)} 套/月</span></div>
    </div>
  `;
}

function renderWuhanDeals(data) {
  const rows = data.recentDeals.map(d => {
    const totalText = d.total ? `${d.total} 万` : '—';
    const unitText = d.unit ? `¥ ${d.unit.toLocaleString()}/㎡` : '—';
    return `
      <tr>
        <td>${d.date}</td>
        <td>${d.layout}</td>
        <td>${d.area} ㎡</td>
        <td>${totalText}</td>
        <td style="color:#ffd700; font-weight:700; font-family:'Space Grotesk'">${unitText}</td>
        <td>${d.floor || '—'}</td>
        <td style="color:#a8b2d1; font-size:12px">${d.note || ''}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('wuhan-deals').innerHTML = `
    <table class="deals-table">
      <thead><tr>
        <th>成交日期</th><th>户型</th><th>建筑面积</th><th>成交总价</th><th>成交单价</th><th>楼层</th><th>备注</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="data-note">※ 部分大户型成交总价/单价因平台限制未公开；以实际公开资料为准。</p>
  `;
}

function renderWuhanPeak(data) {
  const p = data.peakComparison;
  document.getElementById('wuhan-peak').innerHTML = `
    <div class="peak-compare">
      <div class="peak-card">
        <div class="peak-label">历史高点</div>
        <div class="peak-date">${p.peakMonth}</div>
        <div class="peak-value">¥ ${p.peakPrice2023.toLocaleString()}/㎡</div>
        <div class="peak-note">疫情后政策宽松 + 光谷/藏龙岛热点</div>
      </div>
      <div class="peak-arrow">
        <div class="arrow-down">▼</div>
        <div class="arrow-percent">${p.totalDecline}%</div>
        <div class="arrow-note">累计下跌</div>
      </div>
      <div class="peak-card current">
        <div class="peak-label">当前</div>
        <div class="peak-date">2026-06</div>
        <div class="peak-value current-value">¥ ${p.currentPrice.toLocaleString()}/㎡</div>
        <div class="peak-note">回到 2016 年附近水平</div>
      </div>
    </div>
  `;
}

function renderWuhanNeighborhood(data) {
  const list = [...data.neighborhoodCompare].sort((a, b) => a.price - b.price);
  const basePrice = list.find(n => n.name.includes('阳光100'))?.price || list[0].price;

  const rows = list.map(n => {
    const diff = Math.round(((n.price - basePrice) / basePrice) * 100);
    const highlight = n.name.includes('阳光100');
    return `
      <tr class="${highlight ? 'highlight-row' : ''}">
        <td style="${highlight ? 'color:#ffd700; font-weight:700' : ''}">${n.name}</td>
        <td>${n.district}</td>
        <td>${n.year}</td>
        <td style="color:#ffd700; font-weight:700; font-family:'Space Grotesk'">¥ ${n.price.toLocaleString()}/㎡</td>
        <td style="${diff > 0 ? 'color:#ff6b81' : 'color:#4fc3f7'}; font-family:'Space Grotesk'">${diff > 0 ? '+' : ''}${diff}%</td>
        <td style="color:#a8b2d1; font-size:12px">${n.tag || ''}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('wuhan-neighborhood').innerHTML = `
    <table class="deals-table">
      <thead><tr>
        <th>小区名</th><th>位置/商圈</th><th>建成年份</th><th>均价</th><th>相对阳光100</th><th>备注</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderWuhanAnalysis(data) {
  const a = data.analysis;
  const strengthsHtml = a.strengths.map(s => `<div class="analysis-item positive-item"><span class="analysis-emoji">✓</span>${s}</div>`).join('');
  const weaknessesHtml = a.weaknesses.map(w => `<div class="analysis-item negative-item"><span class="analysis-emoji">⚠</span>${w}</div>`).join('');
  const outlookHtml = a.outlook.map(o => `<div class="analysis-item neutral-item"><span class="analysis-emoji">◆</span>${o}</div>`).join('');

  document.getElementById('wuhan-analysis').innerHTML = `
    <div class="analysis-block">
      <div class="analysis-summary">${a.summary}</div>
      <div class="analysis-columns">
        <div class="analysis-col">
          <div class="analysis-col-title positive">✓ 小区优势</div>
          ${strengthsHtml}
        </div>
        <div class="analysis-col">
          <div class="analysis-col-title negative">⚠ 风险与不足</div>
          ${weaknessesHtml}
        </div>
        <div class="analysis-col">
          <div class="analysis-col-title neutral">◆ 前景与建议</div>
          ${outlookHtml}
        </div>
      </div>
      <div class="data-source-block">
        <div class="source-title">📚 数据来源</div>
        <ul class="source-list">
          <li>房天下：<a href="${data.scrapUrls.fang}" target="_blank" rel="noopener">周报告 / 成交数据</a></li>
          <li>安居客：<a href="${data.scrapUrls.anjuke}" target="_blank" rel="noopener">小区挂牌数据</a></li>
          <li>链家：${data.scrapUrls.lianjia}</li>
          <li>成交记录：${data.scrapUrls.chengjiao}</li>
        </ul>
        <div class="source-note">※ 不同平台统计口径与样本数存在差异（优质精装样本价偏高）；以上反映公开市场信息，每日自动抓取并更新。</div>
      </div>
    </div>
  `;
}

// ============================================================
// Tab 5: 70万投资筛选（租售比 > 5%）
// ============================================================
function initInvestFilter() {
  const container = document.getElementById('invest-filter-results');
  const budgetInput = document.getElementById('invest-budget-input');
  const yieldInput = document.getElementById('invest-yield-input');
  const budgetVal = document.getElementById('invest-budget-val');
  const yieldVal = document.getElementById('invest-yield-val');

  if (!container) return;

  if (budgetInput) {
    budgetInput.addEventListener('input', () => {
      if (budgetVal) budgetVal.textContent = budgetInput.value;
    });
  }
  if (yieldInput) {
    yieldInput.addEventListener('input', () => {
      if (yieldVal) yieldVal.textContent = yieldInput.value;
    });
  }

  const btn = document.getElementById('invest-filter-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const budget = parseInt(budgetInput ? budgetInput.value : 70, 10);
      const minYield = parseFloat(yieldInput ? yieldInput.value : 5);
      renderInvestFilterResults(budget, minYield);
    });
  }

  renderInvestFilterResults(70, 5);
}

function renderInvestFilterResults(budget, minYield) {
  const container = document.getElementById('invest-filter-results');
  if (!container) return;

  const db = (typeof INVEST_FILTER_DB !== 'undefined') ? INVEST_FILTER_DB.communities : [];
  const range = Math.max(15, budget * 0.3);

  const matched = db.filter(c =>
    c.totalPrice >= budget - range &&
    c.totalPrice <= budget + range &&
    c.rentalYield >= minYield
  ).sort((a, b) => b.rentalYield - a.rentalYield);

  const all = db.filter(c =>
    c.totalPrice >= budget - range &&
    c.totalPrice <= budget + range
  ).sort((a, b) => b.rentalYield - a.rentalYield);

  const summaryEl = document.getElementById('invest-filter-summary');
  if (summaryEl) {
    const minMatchedYield = matched.length > 0 ? matched[matched.length - 1].rentalYield.toFixed(2) : '—';
    summaryEl.innerHTML = `
      <div class="filter-stat">
        <span class="filter-stat-label">筛选条件</span>
        <span class="filter-stat-value">总价 <b>${(budget - range).toFixed(0)}-${(budget + range).toFixed(0)}万</b></span>
        <span class="filter-stat-value">租售比 ≥ <b>${minYield}%</b></span>
        <span class="filter-stat-value">满足小区</span>
        <span class="filter-stat-value highlight">${matched.length} 个</span>
      </div>
      <div class="filter-stat">
        <span class="filter-stat-label">符合条件</span>
        <span class="filter-stat-value">最高租售比 <b class="highlight">${matched.length > 0 ? matched[0].rentalYield.toFixed(2) : '—'}%</b></span>
        <span class="filter-stat-value">最低（满足）<b>${minMatchedYield}%</b></span>
        <span class="filter-stat-value">全部候选 <b>${all.length} 个</b></span>
        <span class="filter-stat-value">未达标 <b style="color:#ff6b81">${all.length - matched.length} 个</b></span>
      </div>
    `;
  }

  if (matched.length === 0) {
    container.innerHTML = `
      <div class="filter-empty">
        <div class="filter-empty-icon">🏚️</div>
        <div class="filter-empty-title">暂无满足条件的小区</div>
        <div class="filter-empty-desc">
          在 <b>${budget}万 ± ${range.toFixed(0)}万</b> 价位区间内，<br>
          租售比 ≥ <b>${minYield}%</b> 的小区为 0 个。<br><br>
          <span style="color:#a8b2d1">建议：适当调低租售比阈值（如 4%），或扩大预算范围。</span>
        </div>
      </div>
      ${renderInvestTable(all)}
    `;
    return;
  }

  container.innerHTML = `
    <div class="filter-result-header">
      <h3 class="filter-result-title">🎯 满足条件的小区（${matched.length} 个）</h3>
      <p class="filter-result-sub">租售比 = (月租金 × 12) ÷ 总价 × 100%</p>
    </div>
    ${renderInvestCards(matched)}
    ${all.length > matched.length ? `
    <div class="filter-divider"></div>
    <div class="filter-result-header" style="margin-top:24px">
      <h3 class="filter-result-title" style="color:#a8b2d1">📋 全部候选小区（${all.length} 个，含未达标）</h3>
    </div>
    ${renderInvestTable(all)}
    ` : ''}
  `;
}

function renderInvestCards(communities) {
  return `<div class="invest-cards">${communities.map(c => {
    const yieldClass = c.rentalYield >= 6 ? 'yield-high' : 'yield-mid';
    const liquidityColor = c.liquidity === '好' ? '#4fc3f7' : (c.liquidity === '中等' ? '#ff9f43' : '#ff6b81');
    return `
    <div class="invest-card ${yieldClass}">
      <div class="invest-card-header">
        <div class="invest-card-name">${c.name}</div>
        <div class="invest-card-score">${c.score}分</div>
        <div class="invest-card-yield ${yieldClass}">${c.rentalYield.toFixed(2)}%</div>
      </div>
      <div class="invest-card-district">${c.district}</div>
      <div class="invest-card-body">
        <div class="invest-row"><span class="invest-row-label">总价</span><span class="invest-row-value price">${c.totalPrice}万</span></div>
        <div class="invest-row"><span class="invest-row-label">单价</span><span class="invest-row-value">¥${c.pricePerSqm.toLocaleString()}/㎡</span></div>
        <div class="invest-row"><span class="invest-row-label">月租金</span><span class="invest-row-value rent">¥${c.monthlyRent.toLocaleString()}/月</span></div>
        <div class="invest-row"><span class="invest-row-label">年租金</span><span class="invest-row-value">¥${c.annualRent.toLocaleString()}/年</span></div>
        <div class="invest-row"><span class="invest-row-label">面积</span><span class="invest-row-value">${c.avgSize}㎡（均型）</span></div>
        <div class="invest-row"><span class="invest-row-label">建成</span><span class="invest-row-value">${c.buildYear}年</span></div>
        <div class="invest-row"><span class="invest-row-label">地铁</span><span class="invest-row-value">${c.metroNearby}</span></div>
        <div class="invest-row"><span class="invest-row-label">流动性</span><span class="invest-row-value" style="color:${liquidityColor}">${c.liquidity}</span></div>
      </div>
      <div class="invest-card-highlights">
        ${c.highlights.map(h => `<span class="highlight-tag">${h}</span>`).join('')}
      </div>
      <div class="invest-card-industry">🏭 主要客群：${c.industry}</div>
      <div class="invest-card-risk">⚠️ ${c.riskNote}</div>
    </div>
  `}).join('')}</div>`;
}

function renderInvestTable(communities) {
  const rows = communities.map(c => {
    const yieldClass = c.rentalYield >= 5 ? 'yield-ok' : 'yield-fail';
    const qualified = c.rentalYield >= 5;
    const liquidityColor = c.liquidity === '好' ? '#4fc3f7' : (c.liquidity === '中等' ? '#ff9f43' : '#ff6b81');
    return `
    <tr class="${qualified ? 'qualified-row' : 'unqualified-row'}">
      <td>${qualified ? '🎯' : '○'}</td>
      <td>${c.name}</td>
      <td>${c.district}</td>
      <td>${c.type}</td>
      <td style="color:#ffd700;font-weight:700">${c.totalPrice}万</td>
      <td>¥${c.pricePerSqm.toLocaleString()}</td>
      <td>${c.avgSize}㎡</td>
      <td style="color:#4fc3f7">¥${c.monthlyRent}/月</td>
      <td class="${yieldClass}">${c.rentalYield.toFixed(2)}%</td>
      <td style="color:${liquidityColor}">${c.liquidity}</td>
      <td>${c.metroNearby}</td>
      <td>${c.buildYear}年</td>
    </tr>
  `}).join('');

  return `
    <div class="invest-table-wrap">
      <table class="invest-table">
        <thead>
          <tr><th></th><th>小区名</th><th>区域</th><th>类型</th><th>总价</th><th>单价</th><th>面积</th><th>月租金</th><th>租售比</th><th>流动性</th><th>地铁</th><th>建成</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

