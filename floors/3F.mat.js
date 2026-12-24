// 3 樓材質（12/22 逐一看照片 01–26 辨識）：顏色＋質感＋細節的描述，網頁照描述用程式重畫（materials.js），不貼照片。
// key：家具用名稱、地板 room:<序>、牆 wall:<序>（序號照 3F.js 的 walls 順序：0 西外牆、1 東外牆、2 前牆、3 後牆…）。
(() => {
  const CREAM = { t: 'paint', c: '#ece5d2', d: '米白油漆牆' };
  const WHITE = { t: 'paint', c: '#eeebe4', d: '白色油漆牆' };
  const PLY = { t: 'ply', c: '#c09a5a', d: '黃木色木夾板隔間，直向木紋' };
  const PLY2 = { t: 'ply', c: '#b8955a', d: '黃木色木夾板（房間內側）' };
  const BATH = { t: 'tile', c: '#eeede8', g: '#cfcdc6', s: 0.2, d: '浴室：白色 20 cm 方磁磚' };
  const FLOOR = { t: 'tile', c: '#d8cfd4', g: '#bdb2b8', s: 0.4, d: '淡紫灰亮面地磚約 40 cm' };
  const D = { doors: 1, panel: true, hv: 0.48 };
  const DOOR = (c, ax) => ({ t: 'wood', c, d: '雕花木門', f: { ['+' + ax]: D, ['-' + ax]: D } }); // ax：門板的兩個大面朝哪個軸
  OH.mats['3F'] = {
    // ---- 地板
    'room:0': { ...FLOOR, d: '主臥：淡紫灰亮面地磚約 40 cm' },
    'room:1': FLOOR,
    'room:2': FLOOR,
    'room:3': { t: 'tile', c: '#c9c3c6', g: '#a9a3a6', s: 0.15, d: '浴室地板：灰紫小磚 15 cm' },
    'room:4': { t: 'tile', c: '#d4d3d6', g: '#b7b6bb', s: 0.3, d: '浴室門口空間：灰白地磚' },
    'room:5': { t: 'tile', c: '#d2d3d7', g: '#b5b6bb', s: 0.3, d: '走廊：灰白亮面地磚 30 cm' },
    'room:6': { t: 'tile', c: '#cbc6bc', g: '#aaa59b', s: 0.2, d: '陽台：灰米色地磚（照片看不到，推測）' },
    // ---- 牆
    'wall:0': { ...WHITE, seg: { '+x': [[0, 3.28, CREAM], [3.28, 9.0, WHITE], [9.0, 11.5, BATH]] }, d: '西外牆：主臥米白、兩間次臥白牆、浴室磁磚' },
    'wall:1': { ...WHITE, seg: { '-x': [[0, 3.3, CREAM]] }, d: '東外牆：主臥米白、走廊白牆' },
    'wall:2': { ...CREAM, d: '前牆：米白（窗、窗型冷氣在這面）' },
    'wall:3': { ...WHITE, seg: { '-z': [[0, 1.66, BATH]] }, d: '後牆：浴室內磁磚，樓梯口白牆' },
    'wall:4': { ...WHITE, f: { '-z': { ...PLY, c: '#c4a160' } }, d: '主臥／次臥（中間）隔間：主臥那面木夾板、次臥那面白漆' },
    'wall:5': PLY, 'wall:6': PLY,
    'wall:7': { ...PLY2, f: { '+z': { ...PLY2, c: '#b08a4a' } }, d: '兩間次臥之間：兩面木夾板' },
    'wall:8': { ...WHITE, f: { '+z': BATH }, d: '次臥（後面）／浴室：臥室那面白漆、浴室那面磁磚' },
    'wall:9': { ...WHITE, d: '較厚的磚牆，白漆（家長 12/22）' },
    'wall:10': { ...PLY2, f: { '+x': PLY }, d: '次臥／走廊隔間：兩面木夾板' },
    'wall:11': { ...PLY2, f: { '+x': PLY } }, 'wall:12': { ...PLY2, f: { '+x': PLY } },
    'wall:13': { ...PLY2, f: { '+x': PLY } }, 'wall:14': { ...PLY2, f: { '+x': PLY } },
    'wall:15': { ...WHITE, d: '柱子：木板包覆，但漆成跟走廊東牆一樣的白色（家長 12/23）' },
    'wall:16': { ...WHITE, f: { '-x': BATH }, d: '浴室東牆：浴室內磁磚、門口空間白漆' },
    'wall:17': { ...WHITE, f: { '-x': BATH } }, 'wall:18': { ...WHITE, f: { '-x': BATH } },
    'wall:19': { ...WHITE, d: '樓梯口白色矮牆' },
    'wall:21': { t: 'tile', c: '#dcdcd4', g: '#c3c3ba', s: 0.1, d: '陽台女兒牆：白灰色小馬賽克磚（2024 外觀照）' },
    'wall:22': { t: 'tile', c: '#7fa58c', g: '#5f8a70', s: 0.1, d: '女兒牆頂一圈綠色馬賽克（2024 外觀照）' },
    'wall:23': { ...WHITE, d: '陽台西側牆，白' }, 'wall:24': { ...WHITE, d: '陽台東側牆，白' },
    'wall:20': { ...WHITE, d: '樓梯上來轉進走廊處東牆的柱子，白漆跟牆一樣（家長 12/23）' },
    // ---- 主臥
    '主臥床頭板（兩張單人床併排）': { t: 'wood', c: '#8a5a33', d: '中棕色雕花木床頭板' },
    '主臥單人床（靠窗）床架': { t: 'wood', c: '#8a5a33', d: '中棕色木床架' },
    '主臥單人床（靠窗）床墊': { t: 'bedding', c: '#efede6', d: '白色床單' },
    '主臥單人床（靠門）床架': { t: 'wood', c: '#8a5a33' },
    '主臥單人床（靠門）床墊': { t: 'bedding', c: '#f1efea', d: '白色床單' },
    '主臥窗型冷氣': { t: 'plastic', c: '#e6e2d4', f: { '+z': { grille: { y0: 0.1, y1: 0.45 } } }, d: '米白窗型冷氣' },
    '主臥窗簾（左）': { t: 'curtain', c: '#e3dce4', d: '白底紫花窗簾' },
    '主臥窗簾（右）': { t: 'curtain', c: '#e3dce4', d: '白底紫花窗簾' },
    '主臥衣櫃（木）': { t: 'wood', c: '#a8723c', f: { '-x': { doors: 2, panel: true, hv: 0.5 } }, d: '橘木色雙門衣櫃' },
    '主臥五斗櫃': { t: 'wood', c: '#8b5a30', f: { '-x': { drawers: 5 } }, d: '深木色五斗櫃' },
    '主臥房門（開著靠東牆）': DOOR('#9a6a38', 'x'),
    '主臥梳妝台': { t: 'plastic', c: '#d9d3bf', d: '米色梳妝台檯面' },
    '主臥梳妝台抽屜': { t: 'plastic', c: '#d9d3bf', f: { '-z': { drawers: 3 } }, d: '米色抽屜' },
    '主臥梳妝鏡': { t: 'wood', c: '#7a5a30', f: { '-z': { doors: 1, glass: true, glassC: '#b8c4c8', hc: 'none' } }, d: '木框鏡子' },
    '綠色板凳': { t: 'plastic', c: '#2f9a52', d: '綠色塑膠板凳' },
    '衣帽架': { t: 'wood', c: '#3a2a20' },
    '主臥布衣櫥': { t: 'fabric', c: '#e3e0d6', d: '米白布衣櫥' },
    '主臥黑色小架': { t: 'metal', c: '#2a2a2a', d: '黑色小鐵架' },
    '電風扇': { t: 'plastic', c: '#e3e7e8', d: '白色立扇' },
    // ---- 次臥（中間）
    '次臥（中間）梳妝台': { t: 'plastic', c: '#d6d0bc', d: '米色梳妝台（相機放在上面）' },
    '次臥（中間）梳妝鏡': { t: 'wood', c: '#7a5a30', f: { '+z': { doors: 1, glass: true, glassC: '#b8c4c8', hc: 'none' } }, d: '木框鏡子' },
    '次臥（中間）雙人床墊': { t: 'bedding', c: '#f0ede4', d: '白色床墊' },
    '次臥（中間）黃色棉被': { t: 'bedding', c: '#efe3a6', c2: '#e2cf7e', d: '淡黃色棉被' },
    '次臥（中間）木抽屜櫃': { t: 'wood', c: '#8a5a30', f: { '-x': { drawers: 4 } }, d: '深木色抽屜櫃' },
    '粉紅塑膠抽屜': { t: 'plastic', c: '#d9a7c0', f: { '-x': { drawers: 3 } }, d: '粉紅半透明塑膠抽屜' },
    '次臥（中間）書櫃': { t: 'wood', c: '#6b4a2c', f: { '-z': { shelves: 5, books: true } }, d: '木書櫃，擺滿書' },
    '次臥（中間）木衣櫥': { t: 'wood', c: '#b8874a', f: { '-z': { doors: 2, panel: true } }, d: '淺木色雙門衣櫥' },
    '次臥（中間）分離式冷氣': { t: 'plastic', c: '#ecebe4', f: { '-z': { grille: { y0: 0.05, y1: 0.35 } } }, d: '白色分離式冷氣' },
    '次臥（中間）房門（開著靠後牆）': DOOR('#a87a44', 'z'),
    '藍色收納箱': { t: 'plastic', c: '#4f63b8', d: '藍色塑膠收納箱' },
    // ---- 次臥（後面）
    '次臥（後面）床頭板': { t: 'wood', c: '#a06a38', d: '木床頭板' },
    '次臥（後面）床架': { t: 'wood', c: '#a06a38', d: '木床架' },
    '次臥（後面）床墊': { t: 'bedding', c: '#c9b49a', c2: '#8a6a4a', d: '米棕色花紋床墊' },
    '次臥（後面）紅被': { t: 'bedding', c: '#b3262e', c2: '#8e1c24', d: '紅色棉被' },
    '次臥（後面）高抽屜櫃': { t: 'wood', c: '#b8915a', f: { '+x': { drawers: 6 } }, d: '淺木色高抽屜櫃' },
    '次臥（後面）分離式冷氣': { t: 'plastic', c: '#ebe8dc', f: { '+z': { grille: { y0: 0.05, y1: 0.35 } } }, d: '米白分離式冷氣' },
    '次臥（後面）房門（開著靠前牆）': DOOR('#b08040', 'z'),
    '藍色水桶': { t: 'plastic', c: '#2f6a8a', d: '藍色水桶' },
    '摺疊小桌': { t: 'wood', c: '#8a6a40', d: '木摺疊小桌' },
    '黃色垃圾桶': { t: 'plastic', c: '#d9b52a', d: '黃色垃圾桶' },
    '次臥（後面）窗簾': { t: 'curtain', c: '#efece4', d: '白色蕾絲窗簾' },
    // ---- 浴室、門口空間、走廊
    '浴缸': { t: 'plastic', c: '#6e2a40', d: '酒紅色浴缸' },
    '藍綠色洗衣籃': { t: 'plastic', c: '#3aa6a0', d: '藍綠色洗衣籃' },
    '洗手台': { t: 'plastic', c: '#ecebe6', d: '白色洗手台' },
    '馬桶': { t: 'plastic', c: '#efeeea', d: '白色馬桶' },
    '浴室門（開著靠東牆）': DOOR('#b48a50', 'x'),
    '瓦斯熱水器': { t: 'plastic', c: '#e6e3da', d: '白色壁掛瓦斯熱水器' },
    '瓦斯桶': { t: 'metal', c: '#8a9098', d: '灰色瓦斯桶' },
    '二層置物架': { t: 'metal', c: '#4a4a4a', f: { '+z': { shelves: 2, items: true, back: '#2e2e2e' }, '-x': { shelves: 2, items: true, back: '#2e2e2e' } }, d: '黑色二層置物架，放雜物' },
    '走廊軟木板（母親節卡片）': { t: 'wood', c: '#b08a5a', f: { '+x': { picture: { fc: '#e8e2d0', art: '#b08a5a', art2: '#d94a6a', fw: 0.03, mw: 0.0 } } }, d: '白框軟木板，釘著母親節卡片' },
  };
})();
