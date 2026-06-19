# 四川经济引力场 · 技术架构文档

## 1. Architecture Design

```mermaid
graph TD
    A[浏览器] --> B[index.html 入口]
    B --> C[CSS 样式层 / 深空主题]
    B --> D[JavaScript 应用层]
    D --> D1[引力场引擎 GravityEngine]
    D --> D2[数据管理 DataManager]
    D --> D3[交互控制 InteractionController]
    D --> D4[预测分析 Predictor]
    E[静态数据 - 四川经济数据集] --> D2
```

## 2. Technology Description

- **前端**：原生 HTML5 + CSS3 + JavaScript (ES2020)，零依赖，单文件部署
- **渲染引擎**：Canvas 2D + requestAnimationFrame，无需任何外部库
- **数据**：硬编码的静态 JSON 数据集（四川 2023-2025 核心经济指标）
- **设计目标**：单文件 HTML，双击即可打开，兼容所有现代浏览器

## 3. 模块架构

| 模块 | 职责 | 关键函数 |
|-----|------|---------|
| GravityEngine | 引力场物理模拟与渲染 | `init()` / `update(dt)` / `render(ctx)` |
| Planet | 单个行星对象 | `updatePosition(t)` / `render(ctx)` / `contains(x, y)` |
| DataManager | 指标数据与年份管理 | `getIndicators(year)` / `getHistory(id, years)` / `predict(id, n)` |
| InteractionController | 鼠标/触控事件处理 | `handleHover(x, y)` / `handleClick(x, y)` / `handleYearChange()` |
| UIPanel | 侧边栏与详情卡渲染 | `renderIndicators()` / `renderDetail(planet)` / `renderInsights()` |

## 4. 数据模型

### 4.1 指标数据结构（Indicators）

```typescript
interface Indicator {
  id: string;
  name: string;        // 中文名
  nameEn: string;      // 英文标签
  category: 'gdp' | 'industry' | 'consumption' | 'investment' | 'finance' | 'livelihood' | 'tech';
  unit: string;        // 单位
  color: string;       // 颜色
  values: { [year: number]: { value: number; growth: number } }; // 多年份数值+增速
  history: number[];   // 历史数据（用于预测）
  weight: number;      // 体量权重(0-1)，决定行星大小
  orbitRadius: number; // 轨道半径，决定与GDP的"距离"
  insight: string;     // AI 战略解读
}
```

### 4.2 初始数据集（21 个核心指标）

| 指标 | 2023值 | 2024值 | 2025值 | 2025增速 | 体量权重 |
|-----|--------|--------|--------|---------|---------|
| GDP | 60132.9 亿 | 64535.0 亿 | 67665.3 亿 | +5.5% | 1.0 |
| 第一产业 | 6056.6 | 6480.0 | 5751.4 | +3.7% | 0.15 |
| 第二产业 | 21306.7 | 22850.0 | 23260.2 | +4.9% | 0.45 |
| 第三产业 | 32769.5 | 35205.0 | 38653.8 | +6.1% | 0.60 |
| 规上工业增加值 | - | - | - | +6.5% | 0.35 |
| 固定资产投资 | - | - | - | -2.4% | 0.30 |
| 社会消费品零售总额 | - | - | 29135.4 | +5.1% | 0.40 |
| 进出口总额 | - | - | 10318.1 | -1.3% | 0.25 |
| CPI | - | - | - | -0.3% | 0.10 |
| 居民人均可支配收入 | - | - | 36120 | +5.2% | 0.30 |
| 常住人口 | - | - | 8318万 | -0.55% | 0.50 |
| 城镇化率 | - | - | 61.38% | +1.28pt | 0.25 |
| 粮食产量 | - | - | 3662.5万 | +0.8% | 0.15 |
| 民营经济增加值 | 32195.1 | - | 38172.0 | +5.5% | 0.55 |
| 高速公路里程 | - | - | 1.1万km | - | 0.10 |
| 快递业务量 | - | - | 52.3亿件 | - | 0.08 |
| 5G基站数 | - | - | 25.2万 | - | 0.12 |
| 规上工业企业数 | - | - | 20088户 | - | 0.20 |
| 人均GDP | - | - | 81124元 | +5.8% | 0.20 |
| 居民消费支出 | - | - | 26073元 | +4.8% | 0.25 |
| 原保险保费收入 | - | - | 2965.5亿 | +5.5% | 0.15 |

### 4.3 未来预测算法

- **算法**：简单线性回归 + 指数平滑 (Holt)
- **预测期**：2026-2030 共 5 年
- **置信区间**：基于历史波动率的 ±2σ
- **前端实现**：`predictLinear(data, yearsAhead)` + `predictExponential(data, yearsAhead)` 取加权平均

## 5. 性能预算

- Canvas 尺寸：最小 800×600，最大 1920×1080（自适应）
- 帧率目标：60 FPS，不得低于 40 FPS
- 每帧绘制对象：1 颗恒星 + 21 颗行星 + ≈100 条引力线 + 300 颗尘埃粒子
- 内存占用：< 20MB
- 文件总大小：< 50KB（不含外部字体）

## 6. 浏览器兼容性

- Chrome/Edge 90+（推荐）
- Firefox 88+
- Safari 14+
- 不支持 IE11
