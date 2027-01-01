/**
 * 妮芙露台灣 2026 簡冊（7月-12月）完整商品資料庫
 * 共 146 項商品，含商品編號、品名、分類、尺寸（單價 / 業績 PV）、顏色及特定顏色尺寸限制。
 * 注意：TW898（事業袋）標記為 excludeFromFreeShipping: true，不計入 NT$18,000 免運門檻。
 */
window.NEFFUL_CATALOG_META = {
  version: '2026 簡冊（7月-12月）',
  region: '台灣 (TW)',
  freeShippingThreshold: 18000,
  standardShippingFee: 150
};

window.NEFFUL_CATEGORIES = [
  '全部',
  '寢具',
  '內衣',
  '外出服',
  '配飾',
  '元氣生活物語',
  '潔淨守護物語',
  '美妍物語',
  '其他'
];

/**
 * Helper: build size entries concisely
 * sizes: Array of { label, price, pv }
 * colors: Array of string OR { label, sizes: string[] } (when color is restricted to specific sizes)
 */
window.NEFFUL_PRODUCTS = [
  // ==========================================
  // 1. 寢具 BEDDING (11)
  // ==========================================
  {
    code: 'BI013',
    name: '夏日薄毯',
    enName: 'Summer Blanket',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '140cm x 200cm', price: 16000, pv: 16931 }],
    colors: ['米白']
  },
  {
    code: 'BI016',
    name: '妮美龍雙面毛毯',
    enName: 'NEORON Dual Sided Blanket',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '180cm x 230cm', price: 58000, pv: 61376 }],
    colors: ['淺棕', '棕色']
  },
  {
    code: 'BI017',
    name: '千鳥紋薄毯',
    enName: 'Houndstooth Light Blanket',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '160cm x 200cm', price: 25300, pv: 26772 }],
    colors: ['淡駝 x 米白']
  },
  {
    code: 'BI020',
    name: '妮美龍床單',
    enName: 'NEORON Bed Sheet',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [
      { label: '單人 (140x240cm)', shortLabel: '單人', price: 18000, pv: 19048 },
      { label: '雙人 (180x250cm)', shortLabel: '雙人', price: 23000, pv: 24339 }
    ],
    colors: [
      '灰色',
      { label: '淡駝', sizes: ['雙人 (180x250cm)'] }
    ]
  },
  {
    code: 'BI021',
    name: '妮美龍床包',
    enName: 'NEORON Fitted Sheet',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '雙人 (152x190x35cm)', shortLabel: '雙人', price: 30800, pv: 32593 }],
    colors: ['灰色']
  },
  {
    code: 'BI031',
    name: '妮美龍兩用被套 (高雅系列)',
    enName: 'NEORON Dual Purpose Quilt Cover',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [
      { label: '單人 (150x210cm)', shortLabel: '單人', price: 44000, pv: 46561 },
      { label: '雙人 (180x210cm)', shortLabel: '雙人', price: 53000, pv: 56085 }
    ],
    colors: ['櫻花粉']
  },
  {
    code: 'BI035',
    name: '妮美龍寢具套組 (兩用被套 & 枕套 x2)',
    enName: 'NEORON Bedding Set',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '雙人套組 (180x210cm + 50x75cm x2)', shortLabel: '雙人套組', price: 61600, pv: 65185 }],
    colors: ['灰色', '香檳金']
  },
  {
    code: 'BI042',
    name: '妮美龍溫芯寢具套組 (溫芯被 & 枕套 x1)',
    enName: 'NEORON Warm Core Bedding Set',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '單人套組 (140x200cm + 50x75cm)', shortLabel: '單人套組', price: 50600, pv: 53545 }],
    colors: ['粉紫']
  },
  {
    code: 'BI092',
    name: '妮美龍枕套',
    enName: 'NEORON Pillow Case',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '50cm x 75cm', price: 6200, pv: 6561 }],
    colors: ['米白']
  },
  {
    code: 'AS049',
    name: '眼罩',
    enName: 'Eye Mask',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: '26cm x 8.5cm', price: 1400, pv: 1481 }],
    colors: ['灰色']
  },
  {
    code: 'AS064',
    name: '眼罩',
    enName: 'Eye Mask',
    category: '寢具',
    subCategory: '寢具系列',
    sizes: [{ label: 'Free Size', price: 1600, pv: 1693 }],
    colors: ['香檳金']
  },

  // ==========================================
  // 2. 內衣 INNERWEAR (43)
  // ==========================================
  // 親柔內衣及居家系列
  {
    code: 'UW108',
    name: '居家短褲',
    enName: 'Home Shorts',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 4600, pv: 4868 },
      { label: 'L', price: 4600, pv: 4868 },
      { label: 'LL', price: 5000, pv: 5291 }
    ],
    colors: ['粉紅']
  },
  {
    code: 'UW114',
    name: '居家女長袖',
    enName: 'Ladies Home Long Sleeve',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'L', price: 9400, pv: 9947 },
      { label: 'LL', price: 9800, pv: 10370 }
    ],
    colors: ['白色']
  },
  {
    code: 'UW115',
    name: '居家男長袖',
    enName: 'Men Home Long Sleeve',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 12300, pv: 13016 },
      { label: 'L', price: 12300, pv: 13016 },
      { label: 'LL', price: 13100, pv: 13862 }
    ],
    colors: ['白色']
  },
  {
    code: 'UW116',
    name: '格紋女長袖內衣',
    enName: 'Checkered Ladies Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6700, pv: 7090 },
      { label: 'L', price: 6700, pv: 7090 },
      { label: 'LL', price: 7100, pv: 7513 }
    ],
    colors: ['白色']
  },
  {
    code: 'UW117',
    name: '格紋男長袖內衣',
    enName: 'Checkered Men Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 7600, pv: 8042 },
      { label: 'L', price: 7600, pv: 8042 }
    ],
    colors: ['白色']
  },
  {
    code: 'UW153',
    name: '親柔女長衫',
    enName: 'Gentle & Soft Ladies Long Top',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'M', price: 5500, pv: 5820 }],
    colors: ['黑色']
  },
  {
    code: 'UW155',
    name: '親柔男無袖內衣',
    enName: 'Gentle & Soft Men Sleeveless Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'M', price: 5200, pv: 5503 }],
    colors: ['黑色']
  },
  {
    code: 'UW156',
    name: '親柔女長袖內衣',
    enName: 'Gentle & Soft Ladies Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'M', price: 6300, pv: 6667 }],
    colors: ['黑色']
  },
  {
    code: 'UW158',
    name: '親柔男長袖內衣',
    enName: 'Gentle & Soft Men Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'M', price: 6900, pv: 7302 }],
    colors: ['黑色']
  },
  {
    code: 'UW159',
    name: '親柔男長內褲',
    enName: 'Gentle & Soft Men Long Pants',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'M', price: 5800, pv: 6138 }],
    colors: ['黑色']
  },
  {
    code: 'UW184',
    name: '柔韻女短袖內衣',
    enName: 'Soft Ladies Short Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 5300, pv: 5608 },
      { label: 'L', price: 5300, pv: 5608 },
      { label: 'LL', price: 5700, pv: 6032 }
    ],
    colors: ['米白']
  },
  {
    code: 'UW185',
    name: '柔韻女長袖內衣',
    enName: 'Soft Ladies Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 5900, pv: 6243 },
      { label: 'L', price: 5900, pv: 6243 },
      { label: 'LL', price: 6200, pv: 6561 }
    ],
    colors: ['米白']
  },
  {
    code: 'UW187',
    name: '柔韻男短袖內衣',
    enName: 'Soft Men Short Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [{ label: 'L', price: 5500, pv: 5820 }],
    colors: ['米白']
  },
  {
    code: 'UW188',
    name: '柔韻男長袖內衣',
    enName: 'Soft Men Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6600, pv: 6984 },
      { label: 'L', price: 6600, pv: 6984 },
      { label: 'LL', price: 6900, pv: 7302 }
    ],
    colors: ['米白']
  },
  {
    code: 'UW192',
    name: '舒適女短袖內衣',
    enName: 'Comfort Ladies Short Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 5500, pv: 5820 },
      { label: 'L', price: 5500, pv: 5820 },
      { label: 'LL', price: 5800, pv: 6138 }
    ],
    colors: ['黑色']
  },
  {
    code: 'UW193',
    name: '舒適女長袖內衣',
    enName: 'Comfort Ladies Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6100, pv: 6455 },
      { label: 'L', price: 6100, pv: 6455 },
      { label: 'LL', price: 6400, pv: 6772 }
    ],
    colors: ['粉紅', '黑色']
  },
  {
    code: 'UW194',
    name: '舒適女長內褲',
    enName: 'Comfort Ladies Long Pants',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6100, pv: 6455 },
      { label: 'L', price: 6100, pv: 6455 },
      { label: 'LL', price: 6400, pv: 6772 }
    ],
    colors: ['粉紅', '黑色']
  },
  {
    code: 'UW196',
    name: '舒適男短袖內衣',
    enName: 'Comfort Men Short Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 5700, pv: 6032 },
      { label: 'L', price: 5700, pv: 6032 },
      { label: 'LL', price: 6000, pv: 6349 }
    ],
    colors: ['黑色']
  },
  {
    code: 'UW197',
    name: '舒適男長袖內衣',
    enName: 'Comfort Men Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6800, pv: 7196 },
      { label: 'L', price: 6800, pv: 7196 },
      { label: 'LL', price: 7100, pv: 7513 }
    ],
    colors: ['膚色', '黑色']
  },
  {
    code: 'UW198',
    name: '舒適男長內褲',
    enName: 'Comfort Men Long Pants',
    category: '內衣',
    subCategory: '親柔內衣及居家系列',
    sizes: [
      { label: 'M', price: 6900, pv: 7302 },
      { label: 'L', price: 6900, pv: 7302 },
      { label: 'LL', price: 7200, pv: 7619 }
    ],
    colors: ['膚色', '黑色']
  },

  // 舒柔系列
  {
    code: 'UW212',
    name: '舒柔男仕長內褲',
    enName: 'Comfort Collection Men Long Pants',
    category: '內衣',
    subCategory: '舒柔系列',
    sizes: [{ label: 'ML', price: 7200, pv: 7619 }],
    colors: ['梅紫']
  },

  // 新雅緻系列
  {
    code: 'UW308',
    name: '雅緻男仕長內褲',
    enName: 'Classic Men Long Pants',
    category: '內衣',
    subCategory: '新雅緻系列',
    sizes: [{ label: 'S', price: 4950, pv: 5238 }],
    colors: ['灰色']
  },
  {
    code: 'UW314',
    name: '新雅緻男仕長內褲',
    enName: 'New Classic Men Long Pants',
    category: '內衣',
    subCategory: '新雅緻系列',
    sizes: [{ label: 'M', price: 4950, pv: 5238 }],
    colors: ['膚色']
  },
  {
    code: 'UW316',
    name: '新雅緻男仕長袖內衣',
    enName: 'New Classic Men Long Sleeve Innerwear',
    category: '內衣',
    subCategory: '新雅緻系列',
    sizes: [{ label: 'M', price: 5040, pv: 5333 }],
    colors: ['膚色']
  },

  // 暖心系列
  {
    code: 'UW405',
    name: '舒暖長袖上衣',
    enName: 'Thermal Long Sleeve Top',
    category: '內衣',
    subCategory: '暖心系列',
    sizes: [
      { label: 'S', price: 9900, pv: 10476 },
      { label: 'M', price: 9900, pv: 10476 },
      { label: 'L', price: 10500, pv: 11111 }
    ],
    colors: ['灰色']
  },
  {
    code: 'UW406',
    name: '舒暖仕女長褲',
    enName: 'Thermal Ladies Long Pants',
    category: '內衣',
    subCategory: '暖心系列',
    sizes: [
      { label: 'S', price: 9300, pv: 9841 },
      { label: 'M', price: 9300, pv: 9841 },
      { label: 'L', price: 10300, pv: 10899 }
    ],
    colors: ['灰色']
  },
  {
    code: 'UW407',
    name: '舒暖男仕長褲',
    enName: 'Thermal Men Long Pants',
    category: '內衣',
    subCategory: '暖心系列',
    sizes: [
      { label: 'S', price: 9700, pv: 10265 },
      { label: 'M', price: 9700, pv: 10265 },
      { label: 'L', price: 10700, pv: 11323 }
    ],
    colors: ['灰色']
  },

  // 內著系列
  {
    code: 'UW602',
    name: '仕女中低腰 (兩件裝)',
    enName: 'Ladies Mid-Low Rise Panties (2 pcs)',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [{ label: '3L', price: 3600, pv: 3810 }],
    colors: ['膚色']
  },
  {
    code: 'UW603',
    name: '仕女低腰褲 (兩件裝)',
    enName: 'Ladies Low Rise Panties (2 pcs)',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'S', price: 2900, pv: 3069 },
      { label: '3L', price: 3510, pv: 3714 }
    ],
    colors: [
      '膚色',
      { label: '灰色', sizes: ['S'] },
      { label: '葡萄紫', sizes: ['S'] }
    ]
  },
  {
    code: 'UW611',
    name: '仕女高腰內褲 (兩件裝)',
    enName: 'Ladies High Rise Panties (2 pcs)',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 3600, pv: 3810 },
      { label: 'L', price: 3600, pv: 3810 },
      { label: 'LL', price: 3800, pv: 4021 },
      { label: '3L', price: 4300, pv: 4550 }
    ],
    colors: [
      { label: '淺桔', sizes: ['M', 'L', 'LL'] },
      '淺藍',
      '酒紅'
    ]
  },
  {
    code: 'UW612',
    name: '仕女中腰內褲 (兩件裝)',
    enName: 'Ladies Mid Rise Panties (2 pcs)',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 3500, pv: 3704 },
      { label: 'L', price: 3500, pv: 3704 },
      { label: 'LL', price: 3700, pv: 3915 },
      { label: '3L', price: 4100, pv: 4339 }
    ],
    colors: [
      { label: '淺藍', sizes: ['L', 'LL', '3L'] },
      '酒紅'
    ]
  },
  {
    code: 'UW616',
    name: '仕女高腰蕾絲內褲 (兩件裝)',
    enName: 'Ladies High Rise Lace Panties (2 pcs)',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 3900, pv: 4127 },
      { label: 'L', price: 3900, pv: 4127 },
      { label: 'LL', price: 4100, pv: 4339 },
      { label: '3L', price: 4500, pv: 4762 }
    ],
    colors: ['膚色']
  },
  {
    code: 'UW701',
    name: '素雅胸罩',
    enName: 'Elegant Bra',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: '70C', price: 5500, pv: 5820 },
      { label: '70D', price: 5500, pv: 5820 },
      { label: '75D', price: 5500, pv: 5820 },
      { label: '75E', price: 5950, pv: 6296 },
      { label: '80D', price: 5500, pv: 5820 },
      { label: '80E', price: 5950, pv: 6296 },
      { label: '85C', price: 5500, pv: 5820 },
      { label: '85D', price: 5500, pv: 5820 },
      { label: '85E', price: 5950, pv: 6296 },
      { label: '90B', price: 5500, pv: 5820 },
      { label: '90C', price: 5500, pv: 5820 },
      { label: '90D', price: 5500, pv: 5820 },
      { label: '90E', price: 5950, pv: 6296 }
    ],
    colors: ['藍色']
  },
  {
    code: 'UW702',
    name: '蕾絲胸罩',
    enName: 'Lace Bra',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: '70A', price: 6150, pv: 6508 },
      { label: '70B', price: 6150, pv: 6508 },
      { label: '70C', price: 6150, pv: 6508 },
      { label: '70D', price: 6150, pv: 6508 },
      { label: '75A', price: 6150, pv: 6508 },
      { label: '75D', price: 6150, pv: 6508 },
      { label: '75E', price: 6600, pv: 6984 },
      { label: '80D', price: 6150, pv: 6508 },
      { label: '80E', price: 6600, pv: 6984 },
      { label: '85A', price: 6150, pv: 6508 },
      { label: '85D', price: 6150, pv: 6508 },
      { label: '90B', price: 6150, pv: 6508 },
      { label: '90C', price: 6150, pv: 6508 },
      { label: '90D', price: 6150, pv: 6508 },
      { label: '90E', price: 6600, pv: 6984 }
    ],
    colors: ['酒紅']
  },
  {
    code: 'UW703',
    name: '素雅內褲',
    enName: 'Elegant Panties',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 2850, pv: 3016 },
      { label: 'LL', price: 3100, pv: 3280 }
    ],
    colors: ['藍色']
  },
  {
    code: 'UW704',
    name: '蕾絲內褲',
    enName: 'Lace Panties',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 2950, pv: 3122 },
      { label: 'L', price: 2950, pv: 3122 },
      { label: 'LL', price: 3200, pv: 3386 }
    ],
    colors: ['酒紅']
  },
  {
    code: 'UW172',
    name: '親柔男四角內褲',
    enName: 'Gentle & Soft Men Boxer Briefs',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [{ label: 'M', price: 3900, pv: 4127 }],
    colors: ['黑色']
  },
  {
    code: 'UW613',
    name: '男仕四角褲',
    enName: 'Men Boxer Briefs',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 3500, pv: 3704 },
      { label: 'L', price: 3500, pv: 3704 },
      { label: 'LL', price: 3700, pv: 3915 },
      { label: '3L', price: 3900, pv: 4127 }
    ],
    colors: ['米白', '灰色']
  },
  {
    code: 'UW614',
    name: '男仕三角褲',
    enName: 'Men Briefs',
    category: '內衣',
    subCategory: '內著系列',
    sizes: [
      { label: 'M', price: 3000, pv: 3175 },
      { label: 'L', price: 3000, pv: 3175 },
      { label: 'LL', price: 3300, pv: 3492 },
      { label: '3L', price: 3500, pv: 3704 }
    ],
    colors: ['米白', '黑色']
  },

  // 貼身系列
  {
    code: 'AS062',
    name: '護身',
    enName: 'Body Warmer',
    category: '內衣',
    subCategory: '貼身系列',
    sizes: [{ label: '70cm x 27cm', price: 2600, pv: 2751 }],
    colors: ['米白', '寶藍', '午夜藍']
  },
  {
    code: 'UW012',
    name: '彈力褲',
    enName: 'Stretch Pants',
    category: '內衣',
    subCategory: '貼身系列',
    sizes: [{ label: 'M', price: 5800, pv: 6138 }],
    colors: ['黑色']
  },
  {
    code: 'UW013',
    name: '運動內衣',
    enName: 'Sports Bra',
    category: '內衣',
    subCategory: '貼身系列',
    sizes: [
      { label: 'M', price: 5900, pv: 6243 },
      { label: 'L', price: 5900, pv: 6243 },
      { label: 'LL', price: 6200, pv: 6561 }
    ],
    colors: ['柔紫']
  },
  {
    code: 'UW014',
    name: '彈力褲',
    enName: 'Stretch Pants',
    category: '內衣',
    subCategory: '貼身系列',
    sizes: [
      { label: 'M', price: 5800, pv: 6138 },
      { label: 'L', price: 5800, pv: 6138 },
      { label: 'LL', price: 6100, pv: 6455 }
    ],
    colors: ['柔紫']
  },

  // ==========================================
  // 3. 外出服 OUTERWEAR (36)
  // ==========================================
  {
    code: 'OC016',
    name: '經典仕女西裝',
    enName: 'Classic Ladies Suit',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: '40', price: 29210, pv: 30910 },
      { label: '42', price: 29210, pv: 30910 },
      { label: '44', price: 29700, pv: 31429 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC017',
    name: '經典男仕西裝',
    enName: 'Classic Men Suit',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: '46W', price: 30690, pv: 32476 },
      { label: '48', price: 31190, pv: 33005 },
      { label: '48W', price: 31190, pv: 33005 },
      { label: '50', price: 31680, pv: 33524 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC020',
    name: '親子Polo衫(男女兼用)',
    enName: 'Unisex Polo Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'XS', price: 8510, pv: 9005 }],
    colors: ['桃紅']
  },
  {
    code: 'OC023',
    name: '靚麗牛仔裙',
    enName: 'Denim Skirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'S', price: 8280, pv: 8762 }],
    colors: ['藍色']
  },
  {
    code: 'OC047',
    name: '運動連身裙',
    enName: 'Sports Dress',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'M', price: 8000, pv: 8466 }],
    colors: ['綠色', '藍色']
  },
  {
    code: 'OC051',
    name: '親柔短袖連身裙',
    enName: 'Gentle & Soft Short Sleeve Dress',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'LL', price: 13500, pv: 14286 }],
    colors: ['深藍']
  },
  {
    code: 'OC061',
    name: '千鳥紋短裙',
    enName: 'Houndstooth Short Skirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 11800, pv: 12487 },
      { label: 'L', price: 11800, pv: 12487 }
    ],
    colors: ['黑色 x 白色']
  },
  {
    code: 'OC063',
    name: 'Polo長洋裝',
    enName: 'Polo Long Dress',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'S', price: 11800, pv: 12487 }],
    colors: ['灰綠']
  },
  {
    code: 'OC065',
    name: '仕女休閒短褲',
    enName: 'Ladies Casual Shorts',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 7900, pv: 8360 },
      { label: 'L', price: 7900, pv: 8360 }
    ],
    colors: ['霧藍']
  },
  {
    code: 'OC070',
    name: '千鳥紋拉鍊外套',
    enName: 'Houndstooth Zip Jacket',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'L', price: 18000, pv: 19048 },
      { label: 'LL', price: 18500, pv: 19577 }
    ],
    colors: ['黑色 x 白色']
  },
  {
    code: 'OC072',
    name: 'Polo短洋裝',
    enName: 'Polo Short Dress',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'M', price: 10450, pv: 11058 }],
    colors: ['酒紅']
  },
  {
    code: 'OC073',
    name: '仕女方領T恤',
    enName: 'Ladies Square Neck T-Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 7700, pv: 8148 },
      { label: 'L', price: 7700, pv: 8148 },
      { label: 'LL', price: 8300, pv: 8783 }
    ],
    colors: ['葡萄紫']
  },
  {
    code: 'OC074',
    name: '仕女短裙',
    enName: 'Ladies Short Skirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 8700, pv: 9206 },
      { label: 'L', price: 8700, pv: 9206 },
      { label: 'LL', price: 9200, pv: 9735 }
    ],
    colors: ['葡萄紫']
  },
  {
    code: 'OC075',
    name: 'V領針織衫(仕女)',
    enName: 'Ladies V-Neck Knitwear',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'LL', price: 15200, pv: 16085 }],
    colors: ['米白']
  },
  {
    code: 'OC076',
    name: 'V領針織衫(男仕)',
    enName: 'Men V-Neck Knitwear',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'L', price: 15000, pv: 15873 }],
    colors: ['藤紫']
  },
  {
    code: 'OC078',
    name: '配色針織外套',
    enName: 'Two-Tone Knit Cardigan',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 13800, pv: 14603 },
      { label: 'L', price: 13800, pv: 14603 },
      { label: 'LL', price: 14500, pv: 15344 }
    ],
    colors: ['灰色']
  },
  {
    code: 'OC079',
    name: '仕女短褲',
    enName: 'Ladies Shorts',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'L', price: 8100, pv: 8571 },
      { label: 'LL', price: 8500, pv: 8995 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC080',
    name: '亨利領T恤',
    enName: 'Henley T-Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 11300, pv: 11958 },
      { label: 'L', price: 11300, pv: 11958 }
    ],
    colors: ['深灰']
  },
  {
    code: 'OC081',
    name: '男仕短褲',
    enName: 'Men Shorts',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 10900, pv: 11534 },
      { label: 'L', price: 10900, pv: 11534 },
      { label: 'LL', price: 11400, pv: 12063 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC083',
    name: '口袋T恤',
    enName: 'Pocket T-Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 9000, pv: 9524 },
      { label: 'L', price: 9000, pv: 9524 },
      { label: 'LL', price: 9300, pv: 9841 }
    ],
    colors: ['藍色']
  },
  {
    code: 'OC084',
    name: '時尚高領罩衫',
    enName: 'Stylish High-Neck Top',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'Free Size', price: 11700, pv: 12381 }],
    colors: ['淺橙', '黑色']
  },
  {
    code: 'OC085',
    name: '時尚Polo衫',
    enName: 'Stylish Polo Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 14000, pv: 14815 },
      { label: 'L', price: 14000, pv: 14815 },
      { label: 'LL', price: 14500, pv: 15344 }
    ],
    colors: ['橄欖綠', '黛藍']
  },
  {
    code: 'OC086',
    name: '連帽長外套',
    enName: 'Hooded Long Coat',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 14900, pv: 15767 },
      { label: 'L', price: 15100, pv: 15979 }
    ],
    colors: ['卡其', '黑色']
  },
  {
    code: 'OC087',
    name: '蕾絲長裙',
    enName: 'Lace Long Skirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 15200, pv: 16085 },
      { label: 'L', price: 15200, pv: 16085 },
      { label: 'LL', price: 15900, pv: 16825 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC088',
    name: '悠美短版小外套',
    enName: 'Elegant Cropped Jacket',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 13400, pv: 14180 },
      { label: 'L', price: 13400, pv: 14180 },
      { label: 'LL', price: 14000, pv: 14815 }
    ],
    colors: ['墨綠']
  },
  {
    code: 'OC089',
    name: '悠美長裙',
    enName: 'Elegant Long Skirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 14000, pv: 14815 },
      { label: 'L', price: 14000, pv: 14815 },
      { label: 'LL', price: 14700, pv: 15556 }
    ],
    colors: ['墨綠']
  },
  {
    code: 'OC090',
    name: '圈織披肩斗篷',
    enName: 'Knitted Poncho Shawl',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [{ label: 'Free Size', price: 14000, pv: 14815 }],
    colors: ['灰色']
  },
  {
    code: 'OC091',
    name: '圈織休閒長褲',
    enName: 'Knitted Casual Pants',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 16300, pv: 17249 },
      { label: 'L', price: 16300, pv: 17249 },
      { label: 'LL', price: 16700, pv: 17672 }
    ],
    colors: ['灰色']
  },
  {
    code: 'OC092',
    name: '長袖Polo針織衫',
    enName: 'Long Sleeve Polo Knitwear',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 16300, pv: 17249 },
      { label: 'L', price: 16300, pv: 17249 },
      { label: 'LL', price: 16900, pv: 17884 }
    ],
    colors: ['淡駝']
  },
  {
    code: 'OC095',
    name: '躍動男T恤',
    enName: 'Active Men T-Shirt',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 8000, pv: 8466 },
      { label: 'L', price: 8000, pv: 8466 },
      { label: 'LL', price: 8300, pv: 8783 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC096',
    name: '躍動男長褲',
    enName: 'Active Men Long Pants',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 11000, pv: 11640 },
      { label: 'L', price: 11000, pv: 11640 },
      { label: 'LL', price: 11400, pv: 12063 }
    ],
    colors: ['黑色']
  },
  {
    code: 'OC097',
    name: '簡約長袖',
    enName: 'Minimalist Long Sleeve',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 10000, pv: 10582 },
      { label: 'L', price: 10000, pv: 10582 },
      { label: 'LL', price: 10300, pv: 10899 }
    ],
    colors: ['炭黑']
  },
  {
    code: 'OC098',
    name: '簡約長褲',
    enName: 'Minimalist Long Pants',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 10900, pv: 11534 },
      { label: 'L', price: 10900, pv: 11534 },
      { label: 'LL', price: 11200, pv: 11852 }
    ],
    colors: ['炭黑']
  },
  {
    code: 'OC099',
    name: '條紋針織衫',
    enName: 'Striped Knitwear',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'M', price: 15500, pv: 16402 },
      { label: 'L', price: 15500, pv: 16402 },
      { label: 'LL', price: 15800, pv: 16720 }
    ],
    colors: ['黑色 x 灰色']
  },
  {
    code: 'OC102',
    name: '牛仔長褲',
    enName: 'Denim Jeans',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'S', price: 18700, pv: 19788 },
      { label: 'M', price: 18900, pv: 20000 },
      { label: 'L', price: 18900, pv: 20000 },
      { label: 'LL', price: 19400, pv: 20529 }
    ],
    colors: ['深藍']
  },
  {
    code: 'OC103',
    name: '輕暖背心',
    enName: 'Light Warm Vest',
    category: '外出服',
    subCategory: '外出服系列',
    sizes: [
      { label: 'S-M', price: 24100, pv: 25503 },
      { label: 'L-LL', price: 25300, pv: 26772 }
    ],
    colors: ['米白']
  },

  // ==========================================
  // 4. 配飾 ACCESSORIES (40)
  // ==========================================
  // 圍巾系列
  {
    code: 'AS001',
    name: '萬用方巾 (兩條裝)',
    enName: 'Multi-Purpose Towel (2 pcs)',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '60cm x 17cm', price: 1040, pv: 1101 }],
    colors: ['白色']
  },
  {
    code: 'AS002',
    name: '萬用長巾',
    enName: 'Multi-Purpose Long Towel',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '100cm x 35cm', price: 2050, pv: 2169 }],
    colors: ['白色']
  },
  {
    code: 'AS056',
    name: '時尚披肩',
    enName: 'Stylish Shawl',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '185cm x 72cm', price: 8000, pv: 8466 }],
    colors: ['白色', '酒紅', '黑色']
  },
  {
    code: 'AS057',
    name: '蕾絲圍巾',
    enName: 'Lace Scarf',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '180cm x 39cm', price: 9800, pv: 10370 }],
    colors: ['灰色', '黑色']
  },
  {
    code: 'AS063',
    name: '亮彩圍巾',
    enName: 'Colorful Scarf',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '180cm x 36cm', price: 4400, pv: 4656 }],
    colors: ['米色', '莓紅', '深藍', '深綠', '黑色']
  },
  {
    code: 'AS065',
    name: '素雅方巾',
    enName: 'Elegant Square Scarf',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '110cm x 110cm', price: 8200, pv: 8677 }],
    colors: ['藍色', '棕色']
  },
  {
    code: 'AS069',
    name: '寬羅紋圍巾',
    enName: 'Wide Ribbed Scarf',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '150cm x 50cm', price: 7400, pv: 7831 }],
    colors: ['淺米']
  },
  {
    code: 'AS071',
    name: '暗紋披肩',
    enName: 'Jacquard Shawl',
    category: '配飾',
    subCategory: '圍巾系列',
    sizes: [{ label: '160cm x 59cm', price: 10500, pv: 11111 }],
    colors: ['卡其', '灰藍']
  },

  // 護具系列
  {
    code: 'SG001',
    name: '肘膝護具 (一雙裝)',
    enName: 'Elbow & Knee Supporter (1 pair)',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [
      { label: 'M', price: 4800, pv: 5079 },
      { label: 'L', price: 4800, pv: 5079 }
    ],
    colors: ['水藍', '深藍', '黑色']
  },
  {
    code: 'SG011',
    name: '悠活護肘 (一雙裝)',
    enName: 'Active Elbow Supporter (1 pair)',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [
      { label: 'M', price: 3000, pv: 3175 },
      { label: 'L', price: 3000, pv: 3175 }
    ],
    colors: ['深灰']
  },
  {
    code: 'SG012',
    name: '悠活護膝 (一雙裝)',
    enName: 'Active Knee Supporter (1 pair)',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [
      { label: 'M', price: 3600, pv: 3810 },
      { label: 'L', price: 3600, pv: 3810 }
    ],
    colors: ['深灰']
  },
  {
    code: 'SG013',
    name: '悠活護腕 (一雙裝)',
    enName: 'Active Wrist Supporter (1 pair)',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [
      { label: 'M', price: 2100, pv: 2222 },
      { label: 'L', price: 2100, pv: 2222 }
    ],
    colors: ['深灰']
  },
  {
    code: 'SG014',
    name: '悠活護踝 (一雙裝)',
    enName: 'Active Ankle Supporter (1 pair)',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [
      { label: 'M', price: 2100, pv: 2222 },
      { label: 'L', price: 2100, pv: 2222 }
    ],
    colors: ['深灰']
  },
  {
    code: 'SG021',
    name: '護肩',
    enName: 'Shoulder Supporter',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [{ label: 'Free Size', price: 10100, pv: 10688 }],
    colors: ['深灰']
  },
  {
    code: 'AS052',
    name: 'NI護腕',
    enName: 'NI Wristband',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [{ label: 'Free Size', price: 1400, pv: 1481 }],
    colors: ['米灰', '黃色', '粉桔', '軍綠', '紅色', '深藍', '黑色']
  },
  {
    code: 'AS070',
    name: 'NI萬用彈力帶',
    enName: 'NI Multi-Purpose Elastic Band',
    category: '配飾',
    subCategory: '護具系列',
    sizes: [{ label: 'Free Size', price: 1100, pv: 1164 }],
    colors: ['藍色']
  },

  // 頸套系列
  {
    code: 'AS066',
    name: '柔美頸套',
    enName: 'Soft Neck Warmer',
    category: '配飾',
    subCategory: '頸套系列',
    sizes: [{ label: '30cm x 25cm', price: 2300, pv: 2434 }],
    colors: ['深藍', '黑色 x 白色']
  },

  // 襪子系列
  {
    code: 'LS001',
    name: '時尚襪套',
    enName: 'Stylish Leg Warmer',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: 'Free Size', price: 3800, pv: 4021 }],
    colors: ['黑色']
  },
  {
    code: 'LS002',
    name: '仕女乾爽襪',
    enName: 'Ladies Dry Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 1800, pv: 1905 }],
    colors: ['酒紅', '深藍', '黑色']
  },
  {
    code: 'LS003',
    name: '紳士乾爽襪',
    enName: 'Men Dry Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '25cm - 27cm', price: 2100, pv: 2222 }],
    colors: ['深藍', '灰色', '黑色']
  },
  {
    code: 'LS005',
    name: '居家襪',
    enName: 'Home Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [
      { label: '23cm - 25cm', price: 1600, pv: 1693 },
      { label: '25cm - 27cm', price: 2200, pv: 2328 }
    ],
    colors: ['酒紅', '灰色', '深藍']
  },
  {
    code: 'LS011',
    name: '健康五指襪 (仕女)',
    enName: 'Ladies Five-Toe Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 1500, pv: 1587 }],
    colors: ['桃粉', '黑色']
  },
  {
    code: 'LS012',
    name: '健康五指襪 (男仕)',
    enName: 'Men Five-Toe Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '25cm - 27cm', price: 1600, pv: 1693 }],
    colors: ['深藍', '黑色']
  },
  {
    code: 'LS014',
    name: '休閒襪',
    enName: 'Casual Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [
      { label: '23cm - 25cm', price: 1400, pv: 1481 },
      { label: '25cm - 27cm', price: 1400, pv: 1481 }
    ],
    colors: ['灰色', '黑色']
  },
  {
    code: 'LS027',
    name: '高筒襪',
    enName: 'Knee High Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '24cm - 26cm', price: 2400, pv: 2540 }],
    colors: ['寶藍', '黑色']
  },
  {
    code: 'LS028',
    name: '船襪',
    enName: 'Ankle Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [
      { label: '23cm - 25cm', price: 1500, pv: 1587 },
      { label: '25cm - 27cm', price: 1500, pv: 1587 }
    ],
    colors: [
      { label: '卡其', sizes: ['25cm - 27cm'] },
      '橙色',
      '酒紅',
      '藍色',
      '黑色'
    ]
  },
  {
    code: 'LS034',
    name: '羅紋居家襪 (仕女)',
    enName: 'Ladies Ribbed Home Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 2000, pv: 2116 }],
    colors: ['白色', '黑色']
  },
  {
    code: 'LS035',
    name: '羅紋居家襪 (男仕)',
    enName: 'Men Ribbed Home Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '25cm - 27cm', price: 2500, pv: 2646 }],
    colors: ['白色', '黑色']
  },
  {
    code: 'LS036',
    name: '波點襪 (仕女)',
    enName: 'Ladies Polka Dot Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 2200, pv: 2328 }],
    colors: ['淡棕']
  },
  {
    code: 'LS037',
    name: '波點襪 (男仕)',
    enName: 'Men Polka Dot Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '25cm - 27cm', price: 2400, pv: 2540 }],
    colors: ['深藍']
  },
  {
    code: 'LS038',
    name: '晶燦仕女襪',
    enName: 'Sparkling Ladies Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 2200, pv: 2328 }],
    colors: ['銀色', '黑色']
  },
  {
    code: 'LS039',
    name: '仕女混紡襪',
    enName: 'Ladies Blended Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '23cm - 25cm', price: 2100, pv: 2222 }],
    colors: ['粉紅']
  },
  {
    code: 'LS040',
    name: '紳士混紡襪',
    enName: 'Men Blended Socks',
    category: '配飾',
    subCategory: '襪子系列',
    sizes: [{ label: '25cm - 27cm', price: 2400, pv: 2540 }],
    colors: ['牛仔藍']
  },

  // 帽・手袖系列
  {
    code: 'AS055',
    name: '運動帽',
    enName: 'Sports Cap',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 7150, pv: 7566 }],
    colors: ['深藍']
  },
  {
    code: 'AS059',
    name: 'NI 針織帽',
    enName: 'NI Knit Beanie',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 4100, pv: 4339 }],
    colors: ['酒紅']
  },
  {
    code: 'AS072',
    name: '針織鴨舌帽',
    enName: 'Knit Cap',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 5700, pv: 6032 }],
    colors: ['灰色']
  },
  {
    code: 'AS017',
    name: '仕女手套',
    enName: 'Ladies Gloves',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 1700, pv: 1799 }],
    colors: ['黑色']
  },
  {
    code: 'AS018',
    name: '紳士手套',
    enName: 'Men Gloves',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 2100, pv: 2222 }],
    colors: ['黑色']
  },
  {
    code: 'AS067',
    name: '仕女手套',
    enName: 'Ladies Gloves',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 1700, pv: 1799 }],
    colors: ['黑色']
  },
  {
    code: 'AS068',
    name: '舒適袖套',
    enName: 'Comfort Arm Sleeves',
    category: '配飾',
    subCategory: '帽・手袖系列',
    sizes: [{ label: 'Free Size', price: 1900, pv: 2011 }],
    colors: ['白色']
  },

  // ==========================================
  // 5. 元氣生活物語 YOUNG LIFE STORY (4)
  // ==========================================
  {
    code: 'HC17',
    name: 'L型發酵乳酸鈣 (PANACAL)',
    enName: 'PANACAL',
    category: '元氣生活物語',
    subCategory: '保健食品',
    sizes: [{ label: '135g/瓶', price: 6700, pv: 7090 }],
    colors: ['-']
  },
  {
    code: 'NE013',
    name: '活荔 (荔枝萃取物沖泡飲品)',
    enName: 'Lychee Extract Drink',
    category: '元氣生活物語',
    subCategory: '保健食品',
    sizes: [{ label: '75g/盒 (2.5g x 30包)', shortLabel: '75g/盒', price: 4900, pv: 5185 }],
    colors: ['-']
  },
  {
    code: 'NE023',
    name: '鮮・魚油',
    enName: 'Fresh Fish Oil',
    category: '元氣生活物語',
    subCategory: '保健食品',
    sizes: [{ label: '43.5g/盒 (725mg x 60顆)', shortLabel: '43.5g/盒', price: 3400, pv: 3598 }],
    colors: ['-']
  },
  {
    code: 'UN11',
    name: '蓋靈活 (Flex-Free)',
    enName: 'Flex-Free',
    category: '元氣生活物語',
    subCategory: '保健食品',
    sizes: [{ label: '30g/盒 (30錠)', shortLabel: '30g/盒', price: 3600, pv: 3810 }],
    colors: ['-']
  },

  // ==========================================
  // 6. 潔淨守護物語 GENTLE CARE STORY (5)
  // ==========================================
  {
    code: 'NS006',
    name: '潔淨洗劑',
    enName: 'Nefful Detergent',
    category: '潔淨守護物語',
    subCategory: '洗劑與洗護',
    sizes: [{ label: '500ml', price: 800, pv: 847 }],
    colors: ['-']
  },
  {
    code: 'NS007',
    name: '潔淨洗劑',
    enName: 'Nefful Detergent',
    category: '潔淨守護物語',
    subCategory: '洗劑與洗護',
    sizes: [{ label: '1200ml', price: 1500, pv: 1587 }],
    colors: ['-']
  },
  {
    code: 'NS008',
    name: '潔淨洗劑旅行組',
    enName: 'Nefful Detergent Travel Set',
    category: '潔淨守護物語',
    subCategory: '洗劑與洗護',
    sizes: [{ label: '125ml x 5 (625ml)', shortLabel: '125ml x 5', price: 1050, pv: 1111 }],
    colors: ['-']
  },
  {
    code: 'NS0016',
    name: '潔淨洗劑',
    enName: 'Nefful Detergent',
    category: '潔淨守護物語',
    subCategory: '洗劑與洗護',
    sizes: [{ label: '125ml', price: 230, pv: 243 }],
    colors: ['-']
  },
  {
    code: 'WB-N',
    name: '洗衣網',
    enName: 'Laundry Net',
    category: '潔淨守護物語',
    subCategory: '洗劑與洗護',
    sizes: [{ label: '106cm x 72cm', price: 500, pv: 529 }],
    colors: ['-']
  },

  // ==========================================
  // 7. 美妍物語 RADIANT STORY (6)
  // ==========================================
  {
    code: 'BW001',
    name: '美肌植物皂',
    enName: 'Botanical Beauty Soap',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '90g x 1入', price: 2600, pv: 2751 }],
    colors: ['-']
  },
  {
    code: 'BW002',
    name: '美肌植物皂 (精巧包)',
    enName: 'Botanical Beauty Soap (Travel Pack)',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '15g x 10入', price: 2700, pv: 2857 }],
    colors: ['-']
  },
  {
    code: 'FB',
    name: '潔顏起泡網',
    enName: 'Foaming Net',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '17cm x 13cm', price: 140, pv: 148 }],
    colors: ['藍色']
  },
  {
    code: 'BW101',
    name: '精華露',
    enName: 'Essence Lotion',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '120ml', price: 3700, pv: 3915 }],
    colors: ['-']
  },
  {
    code: 'BW102',
    name: '精華乳',
    enName: 'Essence Emulsion',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '50ml', price: 4200, pv: 4444 }],
    colors: ['-']
  },
  {
    code: 'BW103',
    name: '精華霜',
    enName: 'Essence Cream',
    category: '美妍物語',
    subCategory: '保養系列',
    sizes: [{ label: '30g', price: 4200, pv: 4444 }],
    colors: ['-']
  },

  // ==========================================
  // 8. 其他 OTHERS (1)
  // ==========================================
  {
    code: 'TW898',
    name: '事業袋',
    enName: 'Distributor Kit',
    category: '其他',
    subCategory: '事業輔銷',
    sizes: [{ label: '單一規格', price: 1500, pv: 0 }],
    colors: ['-'],
    excludeFromFreeShipping: true
  }
];
