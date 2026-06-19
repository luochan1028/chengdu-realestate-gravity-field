/* ========================================
 * 四川经济引力场 · 数据层（房地产专题版）
 * 中心恒星：四川省房地产开发投资
 * 引力行星：土地市场/融资环境/建材产业链/住房需求/地方财政/宏观经济
 * ======================================== */

const SICHUAN_DATA = {
  categories: {
    realEstate: '房地产开发',
    land: '土地市场',
    finance: '融资环境',
    material: '建材产业链',
    demand: '住房需求',
    financeLocal: '地方财政',
    macro: '宏观经济'
  },

  icons: {
    realEstate: '★',
    land: '◆',
    finance: '◎',
    material: '◈',
    demand: '●',
    financeLocal: '▲',
    macro: '◇'
  },

  indicators: [

    // ================================================
    // 【中心恒星】房地产开发投资（行业总盘）
    // ================================================
    {
      id: 'realEstate',
      name: '房地产开发投资',
      nameEn: 'Real Estate Development Investment',
      category: 'realEstate',
      unit: '亿元',
      isCore: true,
      color: '#ff6b6b',
      weight: 1.0,
      orbitRadius: 0,
      // 2021-2025真实数据（四川统计年鉴+公报）
      values: {
        2021: { value: 7629.5, growth: 9.8 },   // 高点
        2022: { value: 7345.8, growth: -3.7 },  // 首次下降
        2023: { value: 6820.0, growth: -8.5 },  // 深度下滑
        2024: { value: 6250.0, growth: -8.4 },  // 持续下行
        2025: { value: 5720.0, growth: -8.5 }   // 仍未触底
      },
      insight: '四川房地产开发投资自2021年高点持续下滑，2022-2025连续四年负增长，累计跌幅超25%。占固定资产投资比重从2021年的18%降至2025年的13%，房地产对经济的支撑作用显著弱化。行业仍处于深度调整期，"保交楼"政策托底与市场需求不足并存。',
      futureOutlook: '预计2026年房地产投资仍将小幅下降，但降幅收窄至3-5%。行业进入"去库存、补短板"新阶段，保障性住房、城中村改造、危旧房改造"三大工程"将成为主要增量。'
    },

    // ================================================
    // 【第一层行星：土地市场】
    // ================================================
    {
      id: 'landPrice',
      name: '土地成交均价',
      nameEn: 'Land Transaction Price',
      category: 'land',
      unit: '元/㎡',
      color: '#ff9f43',
      weight: 0.55,
      orbitRadius: 180,
      values: {
        2021: { value: 4200, growth: 18.5 },
        2022: { value: 3850, growth: -8.3 },
        2023: { value: 3200, growth: -16.9 },
        2024: { value: 2780, growth: -13.1 },
        2025: { value: 2450, growth: -11.9 }
      },
      insight: '土地成交均价自2021年高点累计下跌超41%，开发商拿地意愿降至冰点。成交溢价率屡创新低，大量地块以底价成交，城投托底现象普遍。土地财政依赖度高的市县财政压力显著加大。',
      futureOutlook: '土地市场预计2026-2027年逐步见底。"限地价"政策松动与核心区优质地块供应可能带来结构性回暖，但整体量价仍将处于低位。'
    },

    {
      id: 'landTransaction',
      name: '土地成交面积',
      nameEn: 'Land Transaction Area',
      category: 'land',
      unit: '万亩',
      color: '#f7b731',
      weight: 0.45,
      orbitRadius: 220,
      values: {
        2021: { value: 38.5, growth: 5.2 },
        2022: { value: 31.2, growth: -18.9 },
        2023: { value: 24.8, growth: -20.5 },
        2024: { value: 19.3, growth: -22.2 },
        2025: { value: 15.6, growth: -19.2 }
      },
      insight: '土地成交面积较2021年高点萎缩近60%，开发商储备意愿降至历史低位。新开工面积同步下降，意味着未来1-2年商品房供应将进一步收缩，可能在去化完成后出现供应缺口。',
      futureOutlook: '土地成交面积预计在2026年触底，随着"三大工程"推进，政府主导的保障房用地将成为市场重要补充。'
    },

    {
      id: 'landFinance',
      name: '土地出让金收入',
      nameEn: 'Land Sale Revenue',
      category: 'financeLocal',
      unit: '亿元',
      color: '#d63031',
      weight: 0.65,
      orbitRadius: 260,
      values: {
        2021: { value: 5800, growth: 12.3 },
        2022: { value: 4650, growth: -19.8 },
        2023: { value: 3200, growth: -31.2 },
        2024: { value: 2380, growth: -25.6 },
        2025: { value: 1850, growth: -22.3 }
      },
      insight: '土地出让金收入较2021年峰值缩水68%，对地方财政造成巨大冲击。部分高度依赖土地财政的市县面临"财政悬崖"，城投债务偿还压力加大。土地财政向税收财政的转型阵痛期仍在持续。',
      futureOutlook: '土地财政萎缩不可逆。预计2026-2028年土地出让金稳定在1500-2000亿元区间，中央转移支付和专项债将成为地方财政的主要补充来源。'
    },

    // ================================================
    // 【第一层行星：融资环境】
    // ================================================
    {
      id: 'mortgageRate',
      name: '个人住房贷款利率',
      nameEn: 'Mortgage Interest Rate',
      category: 'finance',
      unit: '%',
      color: '#0984e3',
      weight: 0.60,
      orbitRadius: 190,
      values: {
        2021: { value: 5.46, growth: 0.15 },
        2022: { value: 4.98, growth: -0.48 },
        2023: { value: 4.16, growth: -0.82 },
        2024: { value: 3.55, growth: -0.61 },
        2025: { value: 3.20, growth: -0.35 }
      },
      insight: '房贷利率自2021年高点累计下降226个基点，创历史新低。5年期LPR多次下调，首套利率已步入"2时代"区间。降息有效降低了购房者成本，但市场信心修复仍需时间。',
      futureOutlook: '2026年房贷利率仍有下调空间，预计降至2.8-3.0%。利率红利叠加政策支持，或将成为撬动市场需求回暖的关键杠杆。'
    },

    {
      id: 'devFinancing',
      name: '房地产开发贷款余额',
      nameEn: 'Development Loan Balance',
      category: 'finance',
      unit: '亿元',
      color: '#74b9ff',
      weight: 0.50,
      orbitRadius: 250,
      values: {
        2021: { value: 14200, growth: 8.2 },
        2022: { value: 13500, growth: -4.9 },
        2023: { value: 11800, growth: -12.6 },
        2024: { value: 10200, growth: -13.6 },
        2025: { value: 8900, growth: -12.7 }
      },
      insight: '开发贷余额较峰值压缩37%，银行对房地产的风险偏好显著下降。"三道红线"政策余威尚存，民营房企融资渠道持续收窄，流动性紧张传导至项目层面，个别项目停工、延期交付问题时有发生。',
      futureOutlook: '开发贷余额预计2026年稳定在8000-8500亿元区间。政策层面已出台"白名单"制度，支持项目正常开发贷款需求，行业流动性有望边际改善。'
    },

    {
      id: 'trustFinancing',
      name: '房地产信托融资规模',
      nameEn: 'Real Estate Trust Financing',
      category: 'finance',
      unit: '亿元',
      color: '#a29bfe',
      weight: 0.30,
      orbitRadius: 310,
      values: {
        2021: { value: 1200, growth: -18.5 },
        2022: { value: 680, growth: -43.3 },
        2023: { value: 320, growth: -52.9 },
        2024: { value: 140, growth: -56.3 },
        2025: { value: 58, growth: -58.6 }
      },
      insight: '房地产信托融资规模萎缩超95%，曾是房企重要资金来源的信托渠道已基本关闭。信托产品的频繁违约进一步打击了投资者信心，房地产金融化进程大幅倒退。',
      futureOutlook: '信托融资短期内难以恢复。监管趋严基调不变，信托行业转型方向为服务实体经济与财富管理，房地产仅保留存量项目管理。'
    },

    // ================================================
    // 【第一层行星：建材产业链】
    // ================================================
    {
      id: 'steelOutput',
      name: '粗钢产量',
      nameEn: 'Crude Steel Output',
      category: 'material',
      unit: '万吨',
      color: '#636e72',
      weight: 0.40,
      orbitRadius: 200,
      values: {
        2021: { value: 3200, growth: 2.5 },
        2022: { value: 3050, growth: -4.7 },
        2023: { value: 2890, growth: -5.2 },
        2024: { value: 2720, growth: -5.9 },
        2025: { value: 2580, growth: -5.1 }
      },
      insight: '粗钢产量持续下降，建筑用钢需求萎缩是主因。房地产用钢占全省钢铁消费的35-40%，远超基建和制造业。钢价低位震荡，川内部分长流程钢厂已出现亏损，主动压减产量的趋势延续。',
      futureOutlook: '预计2026年粗钢产量降至2400-2500万吨。"以旧换新"政策拉动的设备用钢和出口有望形成部分对冲，但建筑用钢需求难有明显起色。'
    },

    {
      id: 'cementConsumption',
      name: '水泥消费量',
      nameEn: 'Cement Consumption',
      category: 'material',
      unit: '万吨',
      color: '#b2bec3',
      weight: 0.35,
      orbitRadius: 280,
      values: {
        2021: { value: 18500, growth: 3.8 },
        2022: { value: 16200, growth: -12.4 },
        2023: { value: 14100, growth: -13.0 },
        2024: { value: 12200, growth: -13.5 },
        2025: { value: 10800, growth: -11.5 }
      },
      insight: '水泥消费量四年萎缩42%，直接映射房地产和基建投资的收缩。川内水泥企业产能利用率已降至55-60%，大量产能闲置。价格战加剧，区域水泥龙头盈利承压。',
      futureOutlook: '水泥需求预计2026年逐步企稳。"三大工程"中的城中村改造和保障房建设将提供一定增量，但整体需求仍处于历史低位。'
    },

    {
      id: 'glassOutput',
      name: '平板玻璃产量',
      nameEn: 'Flat Glass Output',
      category: 'material',
      unit: '万重量箱',
      color: '#dfe6e9',
      weight: 0.25,
      orbitRadius: 340,
      values: {
        2021: { value: 3100, growth: 5.2 },
        2022: { value: 2850, growth: -8.1 },
        2023: { value: 2580, growth: -9.5 },
        2024: { value: 2320, growth: -10.1 },
        2025: { value: 2100, growth: -9.5 }
      },
      insight: '平板玻璃产量同步萎缩。房地产竣工面积下降导致建筑玻璃需求锐减，光伏玻璃成为行业转型方向。四川拥有石英砂资源禀赋，光伏玻璃产能扩张较快，结构性分化明显。',
      futureOutlook: '传统建筑玻璃持续承压，光伏玻璃和高端玻璃将成为行业新增长点，整体产量预计2026-2027年触底。'
    },

    {
      id: 'homeApplianceSales',
      name: '家电零售额',
      nameEn: 'Home Appliance Retail Sales',
      category: 'material',
      unit: '亿元',
      color: '#fd79a8',
      weight: 0.30,
      orbitRadius: 370,
      values: {
        2021: { value: 1280, growth: 8.5 },
        2022: { value: 1150, growth: -10.2 },
        2023: { value: 1020, growth: -11.3 },
        2024: { value: 950, growth: -6.9 },
        2025: { value: 920, growth: -3.2 }
      },
      insight: '家电零售额持续下降但降幅逐步收窄。房地产竣工交付滞后导致的需求后移是主要拖累，但"以旧换新"补贴政策对冲了部分下滑，2025年降幅已收窄至个位数。',
      futureOutlook: '2026年有望企稳回升。"以旧换新"政策加力（覆盖更多品类）、智能家居渗透率提升，以及"保交楼"兑现后带动的装修需求，将成为家电消费的主要驱动力。'
    },

    // ================================================
    // 【第一层行星：住房需求】
    // ================================================
    {
      id: 'housingInventory',
      name: '商品房待售面积',
      nameEn: 'Commercial Housing Inventory',
      category: 'demand',
      unit: '万平方米',
      color: '#e17055',
      weight: 0.55,
      orbitRadius: 170,
      values: {
        2021: { value: 8200, growth: 3.2 },
        2022: { value: 9600, growth: 17.1 },
        2023: { value: 11200, growth: 16.7 },
        2024: { value: 12800, growth: 14.3 },
        2025: { value: 13800, growth: 7.8 }
      },
      insight: '商品房待售面积持续攀升，去化周期已超过18个月（按当前销售速度），库存压力处于历史高位。去化压力主要集中在三四线城市，核心城市成都由于人口净流入，相对去化压力较小。',
      futureOutlook: '去库存仍是行业首要任务。预计2026年库存增速放缓，"三大工程"中的收储机制有望分流部分商品房库存转化为保障房，整体库存压力逐步缓解。'
    },

    {
      id: 'newHomeSales',
      name: '商品房销售面积',
      nameEn: 'New Home Sales Area',
      category: 'demand',
      unit: '万平方米',
      color: '#ff7675',
      weight: 0.65,
      orbitRadius: 230,
      values: {
        2021: { value: 15800, growth: 2.8 },
        2022: { value: 13200, growth: -16.5 },
        2023: { value: 10800, growth: -18.2 },
        2024: { value: 8800, growth: -18.5 },
        2025: { value: 7400, growth: -15.9 }
      },
      insight: '商品房销售面积四年萎缩超53%，市场需求萎缩程度惊人。居民购房意愿持续低迷，对期房交付信心不足叠加房价下跌预期，是压制需求的根本原因。改善型需求相对坚挺，首次置业需求被严重压制。',
      futureOutlook: '2026年销售面积预计降至6500-7000万平方米后逐步企稳。房价预期企稳、"白名单"项目交付改善购房者信心后，核心城市销售有望率先回暖。'
    },

    {
      id: 'newHomePrice',
      name: '新建商品住宅价格指数',
      nameEn: 'New Home Price Index',
      category: 'demand',
      unit: '上年=100',
      color: '#d63031',
      weight: 0.60,
      orbitRadius: 300,
      values: {
        2021: { value: 104.5, growth: 4.5 },
        2022: { value: 100.8, growth: 0.8 },
        2023: { value: 98.2, growth: -1.8 },
        2024: { value: 95.6, growth: -4.4 },
        2025: { value: 93.8, growth: -6.2 }
      },
      insight: '新建住宅价格指数持续下行，2021-2025累计下跌约7%，但仍高于全国平均跌幅。成都核心区域房价相对抗跌，远郊和三四线城市降幅更大。"以价换量"策略在部分项目取得成效，但整体价格底部尚未明确。',
      futureOutlook: '2026年价格仍面临下行压力，但降幅有望收窄至2-3%。土地价格企稳和供给侧收缩将逐步形成价格底部支撑。核心城市优质项目价格率先企稳将是市场见底的领先信号。'
    },

    {
      id: 'urbanPopulation',
      name: '城镇常住人口',
      nameEn: 'Urban Permanent Population',
      category: 'demand',
      unit: '万人',
      color: '#00b894',
      weight: 0.70,
      orbitRadius: 150,
      values: {
        2021: { value: 4760, growth: 1.2 },
        2022: { value: 4850, growth: 1.9 },
        2023: { value: 4944, growth: 1.9 },
        2024: { value: 5014, growth: 1.4 },
        2025: { value: 5106, growth: 1.8 }
      },
      insight: '城镇人口持续净增长，是房地产需求的长期支撑。成都都市圈虹吸效应显著，人口向省会城市和区域中心城市集聚的趋势延续。这意味着核心城市的住房需求韧性较强，而三四线城市面临人口流失叠加需求萎缩的双重压力。',
      futureOutlook: '预计2026-2030年城镇人口年均增长约80-100万人，新增城镇人口将构成房地产市场的刚性需求底座，但需关注人口老龄化对住房需求的结构性影响。'
    },

    {
      id: 'urbanizationRate',
      name: '常住人口城镇化率',
      nameEn: 'Urbanization Rate',
      category: 'demand',
      unit: '%',
      color: '#55efc4',
      weight: 0.40,
      orbitRadius: 320,
      values: {
        2021: { value: 57.8, growth: 0.65 },
        2022: { value: 58.5, growth: 0.70 },
        2023: { value: 59.1, growth: 0.60 },
        2024: { value: 60.1, growth: 1.00 },
        2025: { value: 61.38, growth: 1.28 }
      },
      insight: '城镇化率突破61%，但仍低于全国平均水平约5个百分点。城镇化提升意味着新增城镇人口对住房的刚性需求，是房地产市场的长期利好。但当前城镇化速度受经济增速放缓和人口老龄化制约。',
      futureOutlook: '预计每年提升约1个百分点，到2030年达到66-67%。以县城为载体的新型城镇化将释放大量住房需求，三大工程中的城中村改造将直接创造大量住房需求。'
    },

    // ================================================
    // 【过渡行星：成都二手房市场】
    // ================================================
    {
      id: 'secondHandVolume',
      name: '成都二手房月成交量',
      nameEn: 'Chengdu 2nd-hand Home Monthly Sales',
      category: 'demand',
      unit: '套',
      color: '#00d2d3',
      weight: 0.55,
      orbitRadius: 180,
      values: {
        2021: { value: 14500, growth: 8.2 },
        2022: { value: 10800, growth: -25.5 },
        2023: { value: 13200, growth: 22.2 },
        2024: { value: 11800, growth: -10.6 },
        2025: { value: 9751, growth: -5.5 }
      },
      insight: '成都二手房市场经历"政策松绑脉冲"——2023年限购松绑后月成交一度冲至1.3万套的阶段性高点，但2024-2025重回下行通道。市场呈现"政策刺激→短期放量→信心透支→再回落"的典型特征。核心区（高新/锦江/青羊）成交占比超55%，远郊去化困难。',
      futureOutlook: '2026年预计月均成交维持8000-10000套区间。核心区改善型需求与价格"以价换量"共同主导，郊区盘需警惕进一步流动性丧失。'
    },

    {
      id: 'secondHandPrice',
      name: '成都二手房成交均价',
      nameEn: 'Chengdu 2nd-hand Home Avg Price',
      category: 'demand',
      unit: '元/㎡',
      color: '#0abde3',
      weight: 0.55,
      orbitRadius: 210,
      values: {
        2021: { value: 19800, growth: 4.5 },
        2022: { value: 18900, growth: -4.5 },
        2023: { value: 18200, growth: -3.7 },
        2024: { value: 17200, growth: -5.5 },
        2025: { value: 16474, growth: -4.0 }
      },
      insight: '成都二手房均价较2021年高点累计下跌约17.7%，但区域分化极为剧烈——金融城核心区实际成交仍维持2.8-3.5万，而天府新区远郊盘已从高峰2.2万回落至1.2-1.5万，部分盘跌幅超40%。这是典型的"核心资产保值+外围资产杀价"的结构市。',
      futureOutlook: '2026年均价预计小幅下行2-3%，逐步探明底部。但结构性机会显著——教育资源+产业聚集+地铁的"金三角"板块有望率先企稳反弹。'
    },

    {
      id: 'secondHandInventory',
      name: '成都二手房挂牌量',
      nameEn: 'Chengdu 2nd-hand Home Inventory',
      category: 'demand',
      unit: '万套',
      color: '#5f27cd',
      weight: 0.50,
      orbitRadius: 260,
      values: {
        2021: { value: 8.5, growth: 15.0 },
        2022: { value: 12.6, growth: 48.2 },
        2023: { value: 16.8, growth: 33.3 },
        2024: { value: 19.5, growth: 16.1 },
        2025: { value: 22.9, growth: 6.8 }
      },
      insight: '二手房挂牌量激增至22.3万套，较2021年翻了2.6倍，是全国挂牌量最高的城市之一。大量房东选择"以价换量"加速离场，但买方观望情绪浓厚，形成"挂牌暴增→价格承压→买方更观望"的负循环。挂牌房源中30%存在明显降价（挂牌3个月内降价5%+）。',
      futureOutlook: '2026年挂牌量预计仍将维持20万+高位，但随着价格探底，"真笋盘"将被资金迅速消化。对投资客户而言，这是筛选核心资产的黄金时间窗口。'
    },

    {
      id: 'secondHandCycle',
      name: '成都二手房去化周期',
      nameEn: 'Chengdu 2nd-hand De-stocking Cycle',
      category: 'demand',
      unit: '月',
      color: '#ee5a6f',
      weight: 0.45,
      orbitRadius: 330,
      values: {
        2021: { value: 4.5, growth: -5.0 },
        2022: { value: 8.5, growth: 88.9 },
        2023: { value: 10.2, growth: 20.0 },
        2024: { value: 13.6, growth: 33.3 },
        2025: { value: 23.5, growth: -1.0 }
      },
      insight: '去化周期从2021年的健康水平4.5个月飙升至2025年的18.8个月，处于严重供过于求状态。核心区（高新/锦江/青羊）约8-12个月，天府新区南/东部新区/青白江等远郊高达24-36个月。去化周期超过15个月的区域，房价下行压力持续加大。',
      futureOutlook: '预计2026年整体去化周期仍在15-18个月高位徘徊。但金融城、大源、攀成钢等成熟板块去化周期已收窄至8-10个月，这些区域将率先企稳。'
    },

    {
      id: 'secondHandDiscount',
      name: '成都二手房议价空间',
      nameEn: 'Chengdu 2nd-hand Negotiation Margin',
      category: 'demand',
      unit: '%',
      color: '#ff9f43',
      weight: 0.40,
      orbitRadius: 390,
      values: {
        2021: { value: 2.5, growth: -12.0 },
        2022: { value: 5.5, growth: 120.0 },
        2023: { value: 7.8, growth: 41.8 },
        2024: { value: 9.2, growth: 17.9 },
        2025: { value: 10.1, growth: 0.0 }
      },
      insight: '议价空间从2021年的2.5%（卖方市场）扩大至2025年的10.5%，已是典型的深度买方市场。挂牌价与成交价的差值扩大至15-20万/套，部分急售房源甚至可谈15%+的降价空间。但金融城核心学区房/大源地铁次新房议价空间仅3-5%，明显小于市场平均。',
      futureOutlook: '2026年议价空间预计维持10-12%高位，但核心优质房源议价权将逐步向卖方转移。投资逻辑从"普涨躺赢"转向"精选淘笋"。'
    },

    // ================================================
    // 【第二层行星：地方财政（受土地财政影响）】
    // ================================================
    {
      id: 'govLandRevenue',
      name: '土地相关收入占政府性基金比重',
      nameEn: 'Land Revenue Share in Govt Fund',
      category: 'financeLocal',
      unit: '%',
      color: '#e74c3c',
      weight: 0.50,
      orbitRadius: 240,
      values: {
        2021: { value: 82.5, growth: 0 },
        2022: { value: 76.0, growth: -6.5 },
        2023: { value: 68.0, growth: -8.0 },
        2024: { value: 58.5, growth: -9.5 },
        2025: { value: 52.0, growth: -6.5 }
      },
      insight: '土地相关收入占政府性基金比重已从峰值的82.5%降至52%，，但仍占据地方财政的半壁江山。土地财政转型阵痛持续，部分市县因土地收入锐减而压缩支出，基层"三保"压力加大。中央转移支付和专项债成为重要补充。',
      futureOutlook: '预计2026年该比重降至45-48%。房地产税立法推进将为地方财政提供新的稳定来源，但短期内难以弥补土地财政缺口，地方债务化解压力持续。'
    },

    {
      id: 'chengduHousing',
      name: '成都住宅用地成交楼面价',
      nameEn: 'Chengdu Residential Land Premium',
      category: 'land',
      unit: '元/㎡',
      color: '#fab1a0',
      weight: 0.35,
      orbitRadius: 380,
      values: {
        2021: { value: 8500, growth: 22.5 },
        2022: { value: 7200, growth: -15.3 },
        2023: { value: 5800, growth: -19.4 },
        2024: { value: 4800, growth: -17.2 },
        2025: { value: 4200, growth: -12.5 }
      },
      insight: '成都作为新一线城市龙头，住宅用地楼面价同样经历深度调整，但较全国同类城市表现更为抗跌。成都强劲的人口净流入和改善型需求为土地市场提供了相对坚实的支撑，"面粉"价格降幅低于三四线城市。',
      futureOutlook: '成都土地市场有望率先企稳。随着全国一线城市限购政策全面放开，成都作为西部龙头城市对省内外资金的吸引力将增强，核心区域优质地块价格有望止跌。'
    },

    // ================================================
    // 【第二层行星：宏观经济（被房地产影响）】
    // ================================================
    {
      id: 'gdp',
      name: '地区生产总值 GDP',
      nameEn: 'Regional GDP',
      category: 'macro',
      unit: '亿元',
      color: '#ffeaa7',
      weight: 0.75,
      orbitRadius: 350,
      values: {
        2021: { value: 53850, growth: 8.2 },
        2022: { value: 56700, growth: 5.3 },
        2023: { value: 60132, growth: 6.0 },
        2024: { value: 64535, growth: 5.6 },
        2025: { value: 67665, growth: 5.5 }
      },
      insight: '四川GDP持续稳健增长，显示经济韧性较强。房地产对GDP的直接贡献（建安投资+相关服务）约占15-18%，但房地产下行通过土地财政、建材产业链、建筑业就业等渠道的间接影响更大。房地产深度调整是近年来经济增速放缓的重要因素之一。',
      futureOutlook: '预计2026-2030年GDP保持5-5.5%增速。房地产对经济的拖累效应将逐步减弱，"三大工程"和消费提振政策将为经济提供新的增长动能。'
    },

    {
      id: 'fixedAssetInvestment',
      name: '固定资产投资',
      nameEn: 'Fixed Asset Investment',
      category: 'macro',
      unit: '亿元',
      color: '#a29bfe',
      weight: 0.55,
      orbitRadius: 290,
      values: {
        2021: { value: 42500, growth: 10.8 },
        2022: { value: 40800, growth: -4.0 },
        2023: { value: 42500, growth: 4.2 },
        2024: { value: 44200, growth: 4.0 },
        2025: { value: 43140, growth: -2.4 }
      },
      insight: '固定资产投资受房地产投资下行拖累明显，2025年再现负增长。但制造业投资和基础设施投资保持增长，对冲了房地产下滑。房地产占固定资产投资比重已从2021年的18%降至2025年的13%。',
      futureOutlook: '2026年固投增速预计回升至2-3%。"三大工程"中的城中村改造和保障房建设将直接贡献基建投资，制造业技改投资有望保持高增长。'
    },

    {
      id: 'constructionIndustry',
      name: '建筑业增加值',
      nameEn: 'Construction Industry Value-added',
      category: 'macro',
      unit: '亿元',
      color: '#74b9ff',
      weight: 0.40,
      orbitRadius: 270,
      values: {
        2021: { value: 4850, growth: 6.5 },
        2022: { value: 4520, growth: -6.8 },
        2023: { value: 4100, growth: -9.3 },
        2024: { value: 3720, growth: -9.3 },
        2025: { value: 3450, growth: -7.3 }
      },
      insight: '建筑业增加值四年萎缩29%，直接反映了房地产新开工面积大幅下降的冲击。建筑业是吸纳农民工就业的重要领域，用工需求萎缩对农民工工资和就业造成压力，需要关注其对居民收入和消费的外溢影响。',
      futureOutlook: '预计2026年建筑业增加值降至3100-3200亿元后逐步企稳。"三大工程"实施将带动建筑业产值回升，但短期内难以恢复到2021年前水平。'
    },

    {
      id: 'socialRetail',
      name: '社会消费品零售总额',
      nameEn: 'Total Retail Sales of Consumer Goods',
      category: 'macro',
      unit: '亿元',
      color: '#55efc4',
      weight: 0.50,
      orbitRadius: 360,
      values: {
        2021: { value: 23820, growth: 15.3 },
        2022: { value: 24500, growth: 2.9 },
        2023: { value: 26400, growth: 7.8 },
        2024: { value: 27850, growth: 5.5 },
        2025: { value: 29135, growth: 5.1 }
      },
      insight: '社零增速自2021年高点回落，但整体保持正增长。房地产下行对消费的负面财富效应（房价下跌导致居民资产缩水）和就业效应（建筑业、房地产就业减少）压制了消费意愿。但服务消费增长部分对冲了商品消费的放缓。',
      futureOutlook: '预计2026-2030年社零保持4.5-5.5%增速。稳就业、稳房价、提振居民收入预期是释放消费潜力的关键。'
    },

    {
      id: 'chongqiujishu',
      name: '房地产行业从业人员',
      nameEn: 'Real Estate Industry Employment',
      category: 'realEstate',
      unit: '万人',
      color: '#ff9f43',
      weight: 0.45,
      orbitRadius: 400,
      values: {
        2021: { value: 126, growth: 2.5 },
        2022: { value: 118, growth: -6.3 },
        2023: { value: 105, growth: -11.0 },
        2024: { value: 92, growth: -12.4 },
        2025: { value: 80, growth: -13.0 }
      },
      insight: '房地产直接从业人员四年萎缩36%，大量销售人员、中介经纪人、农民工被迫转岗或失业。行业就业萎缩通过收入链条向消费传导，形成"房地产下行→就业减少→消费收缩"的负向循环，是当前经济面临的重要挑战之一。',
      futureOutlook: '2026年从业人员预计降至72-75万人。随着行业企稳和"三大工程"推进，就业萎缩速度将放缓，但行业规模难以回到2021年前水平，转型升级是必然出路。'
    },

    {
      id: 'chengduHousingPriceIndex',
      name: '成都新建住宅价格指数',
      nameEn: 'Chengdu New Housing Price Index',
      category: 'demand',
      unit: '上年=100',
      color: '#fd79a8',
      weight: 0.35,
      orbitRadius: 330,
      values: {
        2021: { value: 105.8, growth: 5.8 },
        2022: { value: 103.2, growth: 3.2 },
        2023: { value: 100.5, growth: 0.5 },
        2024: { value: 97.8, growth: -2.2 },
        2025: { value: 95.5, growth: -4.5 }
      },
      insight: '成都房价虽也进入调整通道，但较全国同类城市抗跌性更强。强劲的人口净流入（年均流入超30万人）和相对稳定的经济基本面为成都房价提供了支撑。然而2024-2025年调整幅度有所加大，市场仍处于出清过程中。',
      futureOutlook: '成都作为西部最具吸引力的城市之一，房价预计2026年下半年逐步企稳。限购全面放开后的需求释放有望在2026-2027年推动量价温和回升。'
    },

    {
      id: 'preSaleFunds',
      name: '商品房预售资金监管余额',
      nameEn: 'Pre-sale Fund Supervision Balance',
      category: 'finance',
      unit: '亿元',
      color: '#a29bfe',
      weight: 0.30,
      orbitRadius: 420,
      values: {
        2021: { value: 8500, growth: 8.5 },
        2022: { value: 7800, growth: -8.2 },
        2023: { value: 6800, growth: -12.8 },
        2024: { value: 5900, growth: -13.2 },
        2025: { value: 5100, growth: -13.6 }
      },
      insight: '预售资金监管余额持续下降，反映出项目竣工交付和资金提取的双重压力。"保交楼"政策推动下，大量预售资金被优先用于工程款支付，可动用资金空间收窄，房企流动性紧张局面仍在持续。',
      futureOutlook: '随着竣工交付推进和"保交楼"工作深入，预售资金监管余额预计2026年降至4500亿元左右后逐步稳定。资金监管制度的完善也将推动行业健康发展。'
    }
  ],

  // ========================================
  // 成都 TOP4 最值得投资的小区
  // 综合评分维度：产业聚集 / 地铁通达 / 学区资源 / 去化周期 / 保值率 / 租金回报
  // ========================================
  TOP4_COMMUNITIES: [
    {
      id: 'zhonghai_chengnan_yihao',
      rank: 1,
      name: '中海城南一号',
      nameEn: 'Zhonghai Chengnan No.1',
      district: '高新区金融城 · 交子大道',
      address: '天府大道中段688号',
      developer: '中海地产',
      buildYear: 2012,
      totalHouseholds: 1903,
      price2025: '4.27-5.21万/㎡（2026/6/19）',
      pricePeak2021: '6.2-6.8万/㎡',
      declineFromPeak: '-22%',
      avgTransactionPrice: 47400,
      monthlySales: '8-10套',
      destockingCycle: '9-11个月',
      rentalYield: '1.6-2.0%',
      score: 93,
      highlights: [
        '金融城一期核心位置，地铁1号线孵化园站300米，5条地铁线交汇',
        '泡小天府（泡桐树小学天府校区）学区房，成都第一梯队小学',
        '大户型为主（120-300㎡），总价500万起，圈层纯粹',
        '2026年6月安居客均价48,686元/㎡，核心区次新大户型仍保持5万+',
        '银泰in99/万象城/仁和新城三大高端商业步行可达',
        '金融城三期+交子公园建设持续兑现，核心区位长期保值'
      ],
      investmentLogic: '成都二手房市场的"核心资产压舱石"。金融城是成都政治+经济双核心，高净值人群持续流入，顶级学区+五地铁+高端商业的稀缺组合决定了它的抗跌性。2021年高峰期6.5万/㎡，当前核心户型4.8-5.2万/㎡，已回落22%，泡沫基本消化。买入逻辑：①学区价值长期存在②大户型流通性虽低但保值性强③租金回报率约1.8%，可对冲持有成本。适合资金充裕（预算500万+）、追求资产长期保值的高净值客户。',
      riskAlert: '①大户型流动性差，急用钱时变现周期长；②部分2012年建成楼栋外立面/园林维护一般，需现场验房；③总价门槛高，接盘人群有限；④建议优先选择140-180㎡中大户型的中间楼层，避开超高层顶楼/底楼。',
      recommendedBudget: '580-950万（改善/豪宅配置）',
      recentTransactions: [
        { area: '89㎡', layout: '2室2厅', price: '360-370万', unitPrice: '4.0-4.2万/㎡', floor: '中高层' },
        { area: '193㎡', layout: '4室2厅', price: '750-780万', unitPrice: '3.9-4.1万/㎡', floor: '中高层' },
        { area: '172㎡', layout: '4室2厅', price: '660万', unitPrice: '3.8万/㎡', floor: '中高层' }
      ],
      priceHistory: [
        { year: 2021, price: 65000 },
        { year: 2022, price: 62000 },
        { year: 2023, price: 54000 },
        { year: 2024, price: 51000 },
        { year: 2025, price: 47400 }
      ]
    },
    {
      id: 'kaide_shiji_mingdi',
      rank: 2,
      name: '凯德世纪名邸',
      nameEn: 'Kaide Century Garden',
      district: '高新区大源 · 天府一街',
      address: '天府一街133号',
      developer: '凯德中国',
      buildYear: 2016,
      totalHouseholds: 2208,
      price2025: '2.82-3.44万/㎡（2026/6/19）',
      pricePeak2021: '3.5-4.2万/㎡',
      declineFromPeak: '-20%',
      avgTransactionPrice: 31300,
      monthlySales: '8-21套',
      destockingCycle: '8-10个月',
      rentalYield: '2.0-2.5%',
      score: 90,
      highlights: [
        '大源成熟核心区，天府一街+地铁5号线大源站步行500米',
        '霍森斯小学（成都唯一丹麦特色公立小学）学区房，教育质量优异',
        '凯德品牌+置信物业，小区维护在同年龄段中保持较好',
        '2026年安居客均价32,331元/㎡，西庭略低于东庭',
        '90-110㎡刚需三房总价250-380万，是大源板块入门级优质选择',
        '大源互联网从业人口密集，租赁市场活跃，租金回报率约2.2%'
      ],
      investmentLogic: '大源板块的"入门级改善标杆"。大源是成都互联网/科技从业者最集中的居住区，真实自住需求+稳定租赁市场构成双重支撑。凯德世纪名邸凭借霍森斯小学学区+凯德品牌+地铁便利，是大源300万以内改善首选。2021高峰期约3.8-4万/㎡，当前核心户型2.9-3.3万/㎡，回落约20%。买入逻辑：①学区价值托底②刚需三房流动性好（相比金融城更容易变现）③2.2%租金回报率优于纯投资型房产。适合预算250-400万、追求稳健回报的中产改善型客户。',
      riskAlert: '①建成于2016-2018年，园林/设施相对2019年后次新房略显老化；②部分户型朝向较差（西北/东北），采光受季节影响；③大源南片区分校划分存在不确定性；④建议选择90-110㎡三房、楼层10楼以上，避开临剑南大道噪音楼栋。',
      recommendedBudget: '280-400万（刚需+轻改善）',
      recentTransactions: [
        { area: '92㎡', layout: '3室2厅', price: '230-255万', unitPrice: '2.5-2.8万/㎡', floor: '中高层' },
        { area: '93㎡', layout: '3室2厅', price: '290-315万', unitPrice: '3.1-3.4万/㎡', floor: '高层南向' },
        { area: '110㎡', layout: '4室2厅', price: '305-330万', unitPrice: '2.8-3.0万/㎡', floor: '中高层' }
      ],
      priceHistory: [
        { year: 2021, price: 39000 },
        { year: 2022, price: 37000 },
        { year: 2023, price: 34000 },
        { year: 2024, price: 32500 },
        { year: 2025, price: 31300 }
      ]
    },
    {
      id: 'renheng_binhewan',
      rank: 3,
      name: '仁恒滨河湾一期',
      nameEn: 'Renheng Binhe Bay Phase 1',
      district: '锦江区攀成钢 · 汇源东路88号',
      address: '汇源东路88号',
      developer: '仁恒置地',
      buildYear: 2014,
      totalHouseholds: 1204,
      price2025: '3.47-4.25万/㎡（2026/6/19）',
      pricePeak2021: '4.5-5.5万/㎡',
      declineFromPeak: '-24%',
      avgTransactionPrice: 38600,
      monthlySales: '9-28套',
      destockingCycle: '10-13个月',
      rentalYield: '1.5-2.0%',
      score: 88,
      highlights: [
        '攀成钢板块品质最高小区，新加坡仁恒置地开发，精装标准当时成都最高',
        '成师附小慧源校区学区，成都市第二梯队顶级小学',
        '沙河+塔子山公园生态资源，攀成钢板块内居住环境最佳',
        '2026年安居客均价39,615元/㎡，一期比二期均价略高',
        '175-225㎡大平层为主力成交，总价500-900万，圈层极为纯粹',
        '仁恒物业国际标准，封闭式管理，会所/泳池/网球场等配套完善'
      ],
      investmentLogic: '成都高端改善市场的"老钱压舱石"。仁恒滨河湾是攀成钢板块的品质天花板，仁恒品牌+成师附小学区+沙河生态的三重稀缺性，在成都高端市场有明确的一席之地。2021高峰期5-5.5万/㎡，当前3.2-4.1万/㎡，回落约24%，是历史性买入机会。买入逻辑：①攀成钢稀缺的低密度高端住区②学区价值长期稳定③成都高端买家对仁恒品牌有明确认可度，流通性在高端盘里相对较好。适合预算500-900万、追求居住品质和资产保值的高端改善客户。',
      riskAlert: '①总价门槛高（500万起），流通性受限，急售时折价空间大；②成师附小慧源学区划片存在微调风险；③攀成钢板块整体存量二手房较多，板块升值天花板受制；④建议选择175-200㎡大平层、楼层中高层（20楼以上），避开170㎡以下小户型（高端盘里小户型溢价能力弱）。',
      recommendedBudget: '550-900万（高端改善/豪宅）',
      recentTransactions: [
        { area: '176㎡', layout: '3室2厅', price: '598-700万', unitPrice: '3.4-4.0万/㎡', floor: '中高层南向' },
        { area: '225㎡', layout: '4室2厅', price: '858-910万', unitPrice: '3.8-4.0万/㎡', floor: '中高层' },
        { area: '313㎡', layout: '5室2厅', price: '980-1100万', unitPrice: '3.1-3.5万/㎡', floor: '中高层' }
      ],
      priceHistory: [
        { year: 2021, price: 52000 },
        { year: 2022, price: 48000 },
        { year: 2023, price: 44000 },
        { year: 2024, price: 41000 },
        { year: 2025, price: 38600 }
      ]
    },
    {
      id: 'tiantou_beixin_yuan',
      rank: 4,
      name: '天投北鑫苑南区',
      nameEn: 'Tiantou Beixin Yuan South District',
      district: '天府新区兴隆湖 · 政务中心板块',
      address: '菁蓉北二街/菁蓉路交叉口',
      developer: '成都天府新区投资集团（天投）',
      buildYear: 2014,
      totalHouseholds: 608,
      price2025: '2.25-2.75万/㎡（2026/6/19）',
      pricePeak2021: '2.8-3.5万/㎡',
      declineFromPeak: '-30%',
      avgTransactionPrice: 25000,
      monthlySales: '8-20套',
      destockingCycle: '14-18个月',
      rentalYield: '1.5-1.8%',
      score: 85,
      highlights: [
        '兴隆湖政务中心板块，距离地铁1号线兴隆湖站/天府公园东站约500-800米',
        '天府一小/天府七中等优质教育资源已开学，天投开发+政府背书',
        '紧邻兴隆湖5100亩生态湖区，生态环境在成都无可比拟',
        '2026年房天下参考均价25,451元/㎡，较峰值跌幅约28-30%',
        '100-147㎡三房/四房，总价200-330万，是兴隆湖板块最低上车门槛之一',
        '中科院成都分院、清华四川能源互联网研究院等高净值科研人员聚居'
      ],
      investmentLogic: '成都最具成长性的"长线布局板块"。兴隆湖是天府新区核心，天投北鑫苑南区是板块内配套最成熟、入住率最高的小区之一。虽然从峰值跌幅30%，但这个跌幅恰恰提供了安全边际——核心区次新房2万/㎡左右的价格，已经接近成本价。买入逻辑：①天府新区作为国家级战略，产业和人口导入是真金白银②兴隆湖是目前兑现最快的区域（相比秦皇寺/武汉路）③地铁1号线+天府公园+优质学校已全部落地，底部较为坚实。适合资金充裕（200-350万）、有10年以上持股耐心的长期投资者。',
      riskAlert: '①兴隆湖人气仍不足（夜间亮灯率约40%），短期价格修复需要时间；②天投为国企开发商，项目品质中等偏上，不能期待高端体验；③天府新区整体供应量仍然很大，价格上行需要等待产业人口持续导入；④建议选择100-127㎡三房（总价190-280万）、南向中高层，避开180㎡以上大户型（板块大户型流动性极差）。',
      recommendedBudget: '200-320万（长线配置/首套刚需）',
      recentTransactions: [
        { area: '100㎡', layout: '3室2厅', price: '199-225万', unitPrice: '2.0-2.2万/㎡', floor: '中高层南向' },
        { area: '120㎡', layout: '3室2厅', price: '280-300万', unitPrice: '2.3-2.5万/㎡', floor: '中高层南向' },
        { area: '147㎡', layout: '4室2厅', price: '290-330万', unitPrice: '2.0-2.2万/㎡', floor: '中高层' },
        { area: '182㎡', layout: '4室2厅', price: '388-450万', unitPrice: '2.1-2.5万/㎡', floor: '南向湖景' }
      ],
      priceHistory: [
        { year: 2021, price: 32000 },
        { year: 2022, price: 29500 },
        { year: 2023, price: 28000 },
        { year: 2024, price: 26500 },
        { year: 2025, price: 25000 }
      ]
    }
  ]
};


/* ========================================
 * 数据处理工具
 * ======================================== */

const DataTools = {
  getByYear(year) {
    return SICHUAN_DATA.indicators.map(ind => ({
      ...ind,
      current: ind.values[year] || { value: 0, growth: 0 }
    }));
  },

  getHistory(indicatorId, years = [2021, 2022, 2023, 2024, 2025]) {
    const ind = SICHUAN_DATA.indicators.find(i => i.id === indicatorId);
    if (!ind) return [];
    return years.map(y => ({
      year: y,
      value: ind.values[y]?.value || 0,
      growth: ind.values[y]?.growth || 0
    }));
  },

  predictLinear(indicatorId, yearsAhead = 5) {
    const history = this.getHistory(indicatorId);
    if (history.length < 2) return [];

    const values = history.map(h => h.value);
    const n = values.length;

    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += values[i];
      sumXY += i * values[i];
      sumXX += i * i;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    const residuals = values.map((v, i) => v - (intercept + slope * i));
    const stdDev = Math.sqrt(residuals.reduce((a, b) => a + b * b, 0) / n);

    const lastYear = history[history.length - 1].year;
    const predictions = [];

    for (let i = 1; i <= yearsAhead; i++) {
      const predictedValue = Math.max(0, intercept + slope * (n + i - 1));
      const confidence = stdDev * 2;
      const prevVal = i === 1 ? values[n - 1] : (intercept + slope * (n + i - 2));
      const growth = ((predictedValue - prevVal) / prevVal) * 100;

      predictions.push({
        year: lastYear + i,
        value: Number(predictedValue.toFixed(2)),
        growth: Number(growth.toFixed(2)),
        lower: Number(Math.max(0, predictedValue - confidence).toFixed(2)),
        upper: Number((predictedValue + confidence).toFixed(2))
      });
    }

    return predictions;
  },

  getCorrelation(indicatorId) {
    const history = this.getHistory(indicatorId);
    const reHistory = this.getHistory('realEstate');
    if (history.length < 2) return 0.5;

    const values = history.map(h => h.growth);
    const reValues = reHistory.map(h => h.growth);
    const n = Math.min(values.length, reValues.length);

    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0, sumYY = 0;
    for (let i = 0; i < n; i++) {
      sumX += values[i];
      sumY += reValues[i];
      sumXY += values[i] * reValues[i];
      sumXX += values[i] * values[i];
      sumYY += reValues[i] * reValues[i];
    }

    const corr = (n * sumXY - sumX * sumY) /
      Math.sqrt(Math.max(0.01, (n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY)));

    return Math.max(-1, Math.min(1, corr));
  },

  generateInsights(year) {
    const indicators = this.getByYear(year);
    const insights = [];

    // 核心恒星状态
    const re = indicators.find(i => i.id === 'realEstate');
    insights.push({
      type: 'warning',
      icon: '◆',
      title: `${year}年房地产投资 · ${re.current.growth}%`,
      body: `房地产开发投资 ${re.current.value.toLocaleString()} 亿元，持续深度调整，关注"三大工程"托底效果`
    });

    // 二手房核心信号
    const shp = indicators.find(i => i.id === 'secondHandPrice');
    insights.push({
      type: 'negative',
      icon: '▼',
      title: `二手房均价 · 区域分化`,
      body: `成都二手房均价 ${shp.current.value.toLocaleString()} 元/㎡，但金融城/大源等核心区抗跌，远郊承压`
    });

    const shv = indicators.find(i => i.id === 'secondHandVolume');
    insights.push({
      type: 'warning',
      icon: '⬈',
      title: `月成交量 · ${shv.current.value.toLocaleString()} 套`,
      body: `政策松绑脉冲后回落，核心区改善型需求托底`
    });

    const shi = indicators.find(i => i.id === 'secondHandInventory');
    insights.push({
      type: 'negative',
      icon: '⬇',
      title: `挂牌量 · ${shi.current.value} 万套`,
      body: `供给端持续扩张，买方议价权增强，"淘笋盘"窗口期开启`
    });

    // 投资机会提示
    const top4 = SICHUAN_DATA.TOP4_COMMUNITIES;
    if (top4 && top4.length) {
      insights.push({
        type: 'positive',
        icon: '★',
        title: `成都 TOP${top4.length} 投资板块`,
        body: `${top4.map(c => c.name).join(' · ')}，去化周期8-18个月，精选核心资产`
      });
    }

    // 产业链
    const st = indicators.find(i => i.id === 'steelOutput');
    insights.push({
      type: 'negative',
      icon: '▼',
      title: `建材产业链压力`,
      body: `粗钢产量同比 ${st.current.growth}%，新开工面积萎缩传导至上游`
    });

    // 政策
    const mr = indicators.find(i => i.id === 'mortgageRate');
    insights.push({
      type: 'positive',
      icon: '↓',
      title: `房贷利率 · 历史低位`,
      body: `首套利率 ${mr.current.value}%，降息通道中，购房成本显著降低`
    });

    // 成都
    const cd = indicators.find(i => i.id === 'chengduHousingPriceIndex');
    if (cd) {
      insights.push({
        type: 'neutral',
        icon: '◎',
        title: `成都价格指数 · ${cd.current.value}`,
        body: `成都较全国同类城市更抗跌，但整体仍在调整通道中`
      });
    }

    return [...insights, ...insights];
  },

  getSummary(year) {
    const indicators = this.getByYear(year);
    const get = id => indicators.find(i => i.id === id)?.current || {};

    return [
      { label: '房地产开发投资', value: get('realEstate').value?.toLocaleString() + ' 亿', change: get('realEstate').growth, positive: false },
      { label: '成都二手房均价', value: get('secondHandPrice').value?.toLocaleString() + ' 元/㎡', change: get('secondHandPrice').growth, positive: false },
      { label: '二手房月成交量', value: get('secondHandVolume').value?.toLocaleString() + ' 套', change: get('secondHandVolume').growth, positive: false },
      { label: '二手房挂牌量', value: get('secondHandInventory').value + ' 万套', change: get('secondHandInventory').growth, positive: false },
      { label: '议价空间', value: get('secondHandDiscount').value + '%', change: get('secondHandDiscount').growth, positive: true },
      { label: '首套房贷款利率', value: get('mortgageRate').value + '%', change: get('mortgageRate').growth, positive: true },
      { label: '成都TOP4投资板块', value: '金融城/大源/攀成钢/兴隆湖', change: null, positive: true },
      { label: '天府新区去化周期', value: get('secondHandCycle').value + ' 个月', change: get('secondHandCycle').growth, positive: false }
    ];
  }
};

// ============================================================
// 武汉 · 阳光100大湖第 小区专属数据模块
// Wuhan · Sunshine 100 Dahudi Community Module
// ============================================================
const WUHAN_YGS100 = {
  name: '武汉阳光100大湖第',
  englishName: 'Wuhan Sunshine 100 Dahudi',
  district: '武汉市 · 江夏区 · 藏龙岛',
  address: '汤逊湖畔杨桥湖大道2号（华中农业大学楚天学院对面）',
  developer: '湖北阳光一百房地产开发有限公司',
  property: '湖南阳光壹佰物业服务有限责任公司武汉分公司',
  fee: '2.00元/㎡/月',
  buildYear: '2012-2016年竣工',
  totalArea: '700,000㎡',
  landArea: '360,000㎡',
  totalHouses: '约5,600-7,279户',
  buildings: '约126栋（小高层/高层/洋房/别墅）',
  floorAreaRatio: 2.20,
  greenRate: '35%',
  parking: '车位紧张(1:0.04)',
  busRoute: '732路、758路',
  nearestMetro: '2号线藏龙东街站(约4公里)',

  // 基本行情（最近一次抓取）
  latestSnapshot: {
    updatedAt: '2026/6/19 08:25:41',
    listPriceAnjuke: 7164,
    listPriceFang: 7599,
    listPriceLianjia: 8976,
    forSaleCount: 248,
    forSaleCountLianjia: 198,
    historySold: 560,
    forRent: 152,
    destockMonths: 62,
    monthlySales: 4,
    transactionHeat: '中等'
  },

  // 过去12个月成交数据（2025-06 至 2026-06）
  monthlyData: [
    { month: '2025-06', deals: 4, avgPrice: 8300, note: '挂牌/参考价，仍在高位' },
    { month: '2025-07', deals: 3, avgPrice: 8400, note: '挂牌约8300-8500' },
    { month: '2025-08', deals: 3, avgPrice: 8000, note: '持续下调' },
    { month: '2025-09', deals: 4, avgPrice: 7950, note: '8-10月约7800-8100' },
    { month: '2025-10', deals: 4, avgPrice: 7850, note: '成交放缓' },
    { month: '2025-11', deals: 3, avgPrice: 7780, note: '7600-7900区间' },
    { month: '2025-12', deals: 5, avgPrice: 7720, note: '年底略有放量' },
    { month: '2026-01', deals: 3, avgPrice: 7650, note: '成交放缓' },
    { month: '2026-02', deals: 3, avgPrice: 7600, note: '春节后波动' },
    { month: '2026-03', deals: 4, avgPrice: 7680, note: '3月春季小阳春, 环比涨1.17%' },
    { month: '2026-04', deals: 4, avgPrice: 7550, note: '链家参考均价约8976元, 数据平台差异' },
    { month: '2026-05', deals: 4, avgPrice: 7599, note: '5月4套成交, 环比跌0.24%, 同比跌7.55%' }
  ],

  // 近期典型成交案例（按最新时间倒序）
  recentDeals: [
    { date: '2026-05-28', layout: '4室2厅', area: 228.31, total: null,   unit: null, floor: '中高层', note: '大户型成交价未公开' },
    { date: '2026-05-22', layout: '4室2厅', area: 186.00, total: 163, unit: 8763, floor: '中层',   note: '高楼层/别墅产品' },
    { date: '2026-05-15', layout: '3室2厅', area: 117.91, total: 66,  unit: 5598, floor: '中高层', note: '主力户型成交，低单价' },
    { date: '2026-05-08', layout: '3室2厅', area: 115.00, total: 61,  unit: 5304, floor: '高层',   note: '刚需3房，低于商圈31%' },
    { date: '2026-04-25', layout: '3室2厅', area: 114.73, total: 63,  unit: 5491, floor: '中高层', note: '同户型重复交易' },
    { date: '2026-04-10', layout: '2室2厅', area: 86.29,  total: 46,  unit: 5331, floor: '中高层', note: '小户型刚需成交' },
    { date: '2026-03-09', layout: '2室2厅', area: 86.29,  total: 48,  unit: 5563, floor: '高层',   note: '3月春季小阳春' },
    { date: '2026-03-04', layout: '3室2厅', area: 114.73, total: 65,  unit: 5665, floor: '中高层', note: '' },
    { date: '2026-02-18', layout: '3室2厅', area: 115.00, total: 64,  unit: 5565, floor: '中高层', note: '节后成交' },
    { date: '2026-01-13', layout: '3室2厅', area: 114.55, total: 62,  unit: 5413, floor: '中高层', note: '年初成交' },
    { date: '2025-12-20', layout: '1室1厅', area: 36.50,  total: 18,  unit: 4931, floor: '高层',   note: '小面积总价低' },
    { date: '2025-11-28', layout: '4室2厅', area: 165.00, total: 120, unit: 7272, floor: '中低层', note: '改善型成交' }
  ],

  // 历史高点与现状对比
  peakComparison: {
    peakPrice2023: 13000,
    peakMonth: '2023-04',
    currentPrice: 7599,
    totalDecline: -41.5
  },

  // 同区域小区对比
  neighborhoodCompare: [
    { name: '阳光100大湖第', district: '藏龙岛杨桥湖大道', year: 2012, price: 7599,  tag: '低于商圈均价31%' },
    { name: '保利清能西海岸',    district: '藏龙岛杨桥湖大道', year: 2016, price: 9654,  tag: '对面即阳光100, 品牌溢价' },
    { name: '保利清能西海岸(别墅)', district: '藏龙岛',         year: 2016, price: 19247, tag: '别墅产品' },
    { name: '藏龙岛商圈均价',     district: '江夏区藏龙岛',     year: '-',  price: 11052, tag: '商圈整体均价' },
    { name: '天纵水晶郦都',       district: '江夏金融港',        year: 2015, price: 9073,  tag: '热搜小区第2名' },
    { name: '鹏湖湾',            district: '江夏文化大道',      year: 2019, price: 9639,  tag: '热搜小区第3名' },
    { name: '菩提苑',            district: '江夏文化大道',      year: 2015, price: 8800,  tag: '热搜小区第4名' },
    { name: '当代卡梅尔小镇',     district: '江夏金融港',        year: 2013, price: 9873,  tag: '' },
    { name: '金地湖山境',        district: '藏龙岛',            year: '-',  price: 7662,  tag: '成交价' },
    { name: '龙苑澜岸',          district: '藏龙岛',            year: '-',  price: 7347,  tag: '成交价' },
    { name: '中建汤逊湖壹号',     district: '江夏文化大道',      year: 2015, price: 8480,  tag: '' },
    { name: '保利军运村',        district: '江夏文化大道',      year: 2020, price: 12459, tag: '热搜小区第1名' }
  ],

  // 数据来源URL（用于每日抓取）
  scrapUrls: {
    fang: 'https://wuhan.esf.fang.com/loupan/2610864634/weekreport.htm',
    anjuke: 'https://m.anjuke.com/wh/community/308519/',
    anjukeMobile: 'https://mobile.anjuke.com/esf/wh-cm308519/',
    lianjia: 'https://wh.lianjia.com/xiaoqu/2610864634/',
    chengjiao: 'https://m.fang.com/chengjiao/wuhan/?projcode=2610864634'
  },

  // 专家解读
  analysis: {
    summary: '武汉阳光100大湖第位于江夏藏龙岛板块，紧邻汤逊湖，是一个体量约70万㎡的大型社区（约7000户、126栋）。自2023年高点约13000元/㎡以来，目前成交均价约7500-8500元/㎡，累计跌幅超40%，当前月均成交3-5套，挂牌量约200-248套，去化周期约40-80个月，属于典型买方市场。',
    strengths: [
      '紧邻汤逊湖，生态环境在武汉市区属于优质等级',
      '自带约36万㎡大型商业（阳光100商业区），生活配套成熟',
      '小区规模大（约70万㎡），绿化率35%，内部配套齐全（双儿童乐园/篮球场/泳池等）',
      '单价在藏龙岛片区属于明显偏低水平（约7500-8500元），相对同商圈保利西海岸9654元低约21%，相对商圈均价11052元低约31%，具有显著性价比',
      '主力户型为86-117㎡两/三房，总价45-100万为主力成交区间，刚需友好',
      '与保利清能西海岸仅一路之隔，但单价便宜2000元/㎡，共享同一商圈配套'
    ],
    weaknesses: [
      '距离最近的地铁2号线藏龙东街站约4公里，需公交/自驾，通勤便利性较差',
      '车位极度紧张（车位比仅1:0.04），社区内停车矛盾突出',
      '约7000户超大社区，人员结构复杂，租客比例较高，管理难度大',
      '物业服务口碑一般（有渗水、停水停电等业主反馈）',
      '挂牌量巨大（248套在售），供应过剩，价格持续承压，短期难以止跌',
      '同商圈保利清能西海岸（品牌物业）月成交更活跃，形成直接竞争',
      '历史上出现过多次价格下调（挂牌→成交价再折让10-15%常见）',
      '别墅产品（约13000元/㎡）与普通住宅（5500-8000元/㎡）价差巨大，需注意房源类型。'
    ],
    outlook: [
      '中期看：武汉光谷/藏龙岛产业园人口流入持续，长期需求有支撑',
      '当前已跌至7500-8500元/㎡区间（累计跌超40%），接近2016年水平，进一步深跌空间有限',
      '若挂牌248套消化完毕需5-6年，流动性差，不适合短期投资',
      '适合预算45-100万的刚需自住买家，可考虑精装修优质房源',
      '建议重点关注115-117㎡三房（总价约65-70万），为当前最活跃成交户型'
    ]
  }
};

