// 1 樓（藥局）材質（12/22 逐一看照片 49–69 辨識）：顏色＋質感＋細節的描述，網頁照描述用程式重畫（materials.js），不貼照片。
// key：家具用名稱、地板 room:<序>、牆 wall:<序>（序號照 1F.js 的 walls 順序：0 西外牆、1 東外牆、2 鐵捲門上方、3 後牆…）、樓梯 stair:<序>。
// 標示帶只畫白色字塊，不寫實際文字（店名、標語不放進模型）。
(() => {
  const SLAT = { t: 'slat', c: '#eceaee', g: '#c9c8cf', d: '白色橫溝槽板牆（掛架用），約 10 cm 一溝' };
  const WHITE = { t: 'paint', c: '#eceae6', d: '白色油漆牆' };
  const WC = { t: 'tile', c: '#e8e7e3', g: '#c9c8c2', s: 0.2, d: '廁所：白色 20 cm 磁磚' };
  const YEL = '#e3b23c', BLUE = '#3b3f86', LILAC = '#b9a9d6', PURPLE = '#5a4b98';
  const FLOOR = { t: 'stone', c: '#73747c', d: '深灰帶斑點地坪' };
  OH.mats['1F'] = {
    // ---- 地板
    'room:0': { ...FLOOR, d: '藥局：深灰帶斑點地坪' },
    'room:1': FLOOR,
    'room:2': { t: 'tile', c: '#c9c7c2', g: '#a9a7a2', s: 0.3, d: '樓梯下：灰白地磚' },
    'room:3': { t: 'tile', c: '#d6d4d0', g: '#b4b2ad', s: 0.2, d: '廁所地板：灰白 20 cm 磚' },
    'room:4': { t: 'tile', c: '#a9a8a4', g: '#8c8b87', s: 0.3, d: '玄關：灰色地磚' },
    // ---- 牆
    'wall:0': { ...SLAT, seg: { '+x': [[9.9, 12.1, WHITE]] }, d: '西牆：藥局段白色溝槽板，後段（樓梯、廁所）白牆' },
    'wall:1': { ...SLAT, seg: { '-x': [[9.9, 12.1, WHITE]] }, d: '東牆：藥局段白色溝槽板，後段白牆' },
    'wall:2': { ...WHITE, d: '鐵捲門上方白牆' },
    'wall:3': { ...WHITE, seg: { '-z': [[0, 1.5, WC]] }, d: '後牆：廁所內磁磚，玄關白牆' },
    'wall:4': { ...WHITE, f: { '-z': SLAT }, d: '調劑室後牆：藥架那面溝槽板、樓梯那面白牆' },
    'wall:5': { ...WHITE, f: { '-z': SLAT } }, 'wall:6': { ...WHITE, f: { '-z': SLAT } },
    'wall:7': { ...WHITE, d: '樓梯平台下方白牆（儲藏櫃門在這面）' },
    'wall:8': { ...WHITE, f: { '+z': WC }, d: '樓梯／廁所之間：廁所那面磁磚' },
    'wall:9': { ...WHITE, f: { '-x': WC } }, 'wall:10': { ...WHITE, f: { '-x': WC } }, 'wall:11': { ...WHITE, f: { '-x': WC } },
    'wall:12': WHITE, 'wall:13': WHITE, 'wall:14': WHITE,
    // ---- 店面
    '鐵捲門（半放下）': { t: 'slat', c: '#9a9ca2', g: '#5f6268', gw: 5, d: '灰色鐵捲門' },
    '西牆前段白色矮台': { t: 'plastic', c: '#e6e4df', d: '白色矮台' },
    '西牆下櫃踢腳': { t: 'plastic', c: BLUE, d: '藍紫色踢腳' },
    '西牆黃色抽屜列': { t: 'plastic', c: YEL, f: { '+x': { drawers: 1, cols: 6 } }, d: '黃色美耐板抽屜一整排' },
    '西牆紫色標示帶': { t: 'plastic', c: PURPLE, f: { '+x': { sign: { every: 1.1 } } }, d: '紫色標示帶、白字' },
    '西牆白色上櫃門': { t: 'plastic', c: '#eceae6', f: { '+x': { doors: 14, hv: 0.15 } }, d: '白色上櫃門' },
    '垃圾桶櫃': { t: 'plastic', c: YEL, f: { '+x': { doors: 1, hv: 0.85 } }, d: '黃色垃圾桶櫃（門上紅字）' },
    '東側黃框玻璃櫃（下）': { t: 'plastic', c: YEL, f: { '-x': { doors: 4, hv: 0.8 } }, d: '黃色下櫃' },
    '東側黃框玻璃櫃（上框）': { t: 'plastic', c: YEL },
    '小白冰箱': { t: 'plastic', c: '#e8e8e6', f: { '-x': { doors: 1, rows: 2, hv: 0.15 } }, d: '白色小冰箱' },
    '東牆下櫃踢腳': { t: 'plastic', c: BLUE, d: '藍紫色踢腳' },
    '東牆黃色抽屜列': { t: 'plastic', c: YEL, f: { '-x': { drawers: 1, cols: 10 } }, d: '黃色美耐板抽屜一整排' },
    '東牆紫色標示帶': { t: 'plastic', c: PURPLE, f: { '-x': { sign: { every: 1.1 } } }, d: '紫色標示帶、白字' },
    '東牆白色上櫃門': { t: 'plastic', c: '#eceae6', f: { '-x': { doors: 12, hv: 0.15 } }, d: '白色上櫃門' },
    '玻璃櫃台前節（黃座）': { t: 'plastic', c: YEL, d: '黃色櫃台底座' },
    '玻璃櫃台後節（黃座）': { t: 'plastic', c: YEL, d: '黃色櫃台底座' },
    '斜角展示櫃橫段（黃座）': { t: 'plastic', c: YEL },
    '斜角展示櫃斜切角（黃座）': { t: 'plastic', c: YEL },
    '斜角展示櫃直段（黃座）': { t: 'plastic', c: YEL },
    '黃色書桌桌面': { t: 'plastic', c: '#e0ad35', d: '黃色美耐板書桌' },
    '書桌西側桌腳板': { t: 'plastic', c: '#e0ad35' },
    '書桌東側抽屜櫃': { t: 'plastic', c: '#e0ad35', f: { '+z': { drawers: 3 } }, d: '黃色抽屜' },
    '辦公椅（座）': { t: 'fabric', c: '#2a2a2c', d: '黑色辦公椅' },
    '辦公椅（椅背）': { t: 'fabric', c: '#2a2a2c' },
    '落地電風扇（立柱）': { t: 'plastic', c: '#d9d4c4' },
    '落地電風扇（扇頭）': { t: 'plastic', c: '#d9d4c4', d: '米色電風扇' },
    // ---- 調劑室
    '調劑台（淡紫色正面）': { t: 'plastic', c: LILAC, d: '淡紫色調劑台' },
    '調劑台黃色檯面（玻璃墊）': { t: 'plastic', c: YEL, d: '黃色檯面、壓玻璃墊' },
    '黑色鐵椅（東）': { t: 'metal', c: '#2a2a2a', d: '黑色鐵椅' },
    '黑色鐵椅（西）': { t: 'metal', c: '#2a2a2a' },
    '西牆白色玻璃層櫃': { t: 'plastic', c: '#eeeef0', f: { '+x': { shelves: 4, items: true, back: '#dcdde2' } }, d: '白框玻璃層櫃' },
    '電腦螢幕（背面朝西）': { t: 'plastic', c: '#2a2a2c', f: { '+x': { screen: true } }, d: '黑色螢幕' },
    '電腦木架（檯面）': { t: 'wood', c: '#b89a6a', d: '淺木架' },
    '電腦木架（腳）': { t: 'wood', c: '#b89a6a' },
    '灰色事務機': { t: 'plastic', c: '#8a8c90', d: '灰色事務機' },
    '白色角鋼架': { t: 'metal', c: '#e4e4e2', f: { '-z': { shelves: 3, items: true, back: '#cfd0d4' } }, d: '白色角鋼架' },
    '點陣印表機': { t: 'plastic', c: '#d8d4c8', d: '米色點陣印表機' },
    '藥架黃色底座': { t: 'plastic', c: YEL },
    '後牆藥架（開放層板）': { t: 'plastic', c: '#eeeef0', f: { '-z': { shelves: 7, items: true, back: '#dedfe4' } }, d: '白色開放藥架，擺滿藥盒' },
    '時鐘': { t: 'plastic', c: '#222222', f: { '+x': { picture: { fc: '#222222', mat: '#f2f2ee', art: '#f2f2ee', fw: 0.02, mw: 0 } } }, d: '黑框圓鐘' },
    // ---- 後段
    '馬桶': { t: 'plastic', c: '#efeeea', d: '白色馬桶' },
    '玄關地板（高一階）': { t: 'tile', c: '#a9a8a4', g: '#8c8b87', s: 0.3, d: '玄關灰色地磚' },
    '廁所門': { t: 'plastic', c: '#e2dccd', f: { '+x': { doors: 1, panel: true, hv: 0.48 }, '-x': { doors: 1, panel: true, hv: 0.48 } }, d: '米白色門' },
    '樓梯下儲藏櫃門': { t: 'paint', c: '#eceae4', f: { '-z': { doors: 1, hv: 0.5 } }, d: '白色矮門' },
    'stair:0': { t: 'wood', c: '#a8743f', d: '木樓梯踏板' },
    'stair:1': { t: 'wood', c: '#a8743f', d: '木轉角平台' },
    'stair:2': { t: 'wood', c: '#a8743f', d: '木樓梯踏板' },
  };
})();
