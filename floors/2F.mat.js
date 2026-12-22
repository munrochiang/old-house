// 2 樓材質（12/22 逐一看照片辨識）：顏色＋質感＋細節的描述，網頁照描述用程式重畫（materials.js），不貼照片。
// key：家具用名稱、地板 room:<序>、牆 wall:<序>（序號照 2F.js 的 walls 順序，shell 的四面外牆是 0 西、1 東、2 前、3 後）、樓梯 stair:<序>。
(() => {
  const WHITE = { t: 'paint', c: '#eeebe4', d: '白色油漆牆' };
  const PLY = { t: 'ply', c: '#c9a46e', d: '淺色木夾板牆，直向木紋，約 91×182 cm 一片' };
  const TOILET = { t: 'tile', c: '#ebe1dd', g: '#cbc1bc', s: 0.15, d: '小廁所：淡粉白色 15 cm 磁磚' };
  const KTILE = { t: 'tile', c: '#efeeea', g: '#d3d1ca', s: 0.2, d: '廚房牆：白色 20 cm 亮面磁磚' };
  const FLOOR = { t: 'tile', c: '#ebe6dc', g: '#cbc4b6', s: 0.3, d: '米白亮面地磚 30 cm' };
  const OAK = '#c49a62';
  OH.mats['2F'] = {
    // ---- 地板
    'room:0': { ...FLOOR, d: '客廳走道：米白亮面地磚 30 cm（兩排）' },
    'room:1': { ...FLOOR, c: '#e6e0d4', d: '客房：米白地磚 30 cm' },
    'room:2': { ...FLOOR, d: '走廊：米白地磚 30 cm' },
    'room:3': { ...FLOOR, c: '#e4e2dc', g: '#c6c3bb', d: '餐廳／廚房：灰白亮面地磚 30 cm' },
    'room:4': { ...FLOOR, c: '#e4e2dc', g: '#c6c3bb' },
    'room:5': { ...FLOOR, c: '#e4e2dc', g: '#c6c3bb', d: '木櫃下空格：同餐廳地磚' },
    'room:6': { t: 'tile', c: '#d9d2cf', g: '#bdb5b0', s: 0.1, d: '小廁所地板：灰白 10 cm 小磚' },
    'room:7': { ...FLOOR, c: '#e4e2dc', g: '#c6c3bb' },
    // ---- 牆（同一面在不同房間材質不同就分段）
    'wall:0': { ...WHITE, seg: { '+x': [[0, 10.4, WHITE], [10.4, 11.5, TOILET]] }, d: '西外牆：客廳、走廊、樓梯間白牆；小廁所內磁磚' },
    'wall:1': { ...WHITE, seg: { '-x': [[0, 4.45, WHITE], [4.45, 6.98, PLY], [6.98, 10.75, KTILE], [10.75, 11.5, WHITE]] }, d: '東外牆：客廳白牆、客房木夾板、廚房白磁磚、樓梯頂白牆' },
    'wall:2': { ...WHITE, d: '前牆：白牆（窗另外畫）' },
    'wall:3': { ...WHITE, seg: { '-z': [[0, 0.92, TOILET], [0.92, 3.77, WHITE]] }, d: '後牆：小廁所內磁磚，其餘白牆' },
    'wall:4': { ...PLY, f: { '-z': { ...PLY, c: '#caa877' } }, d: '客廳／客房隔間：兩面都是木夾板（客廳那面掛照片牆）' },
    'wall:5': PLY,
    'wall:6': { ...PLY, d: '客房西牆（走廊側也是大片木夾板）' },
    'wall:7': PLY,
    'wall:8': { ...PLY, d: '客房／餐廳隔間：兩面木夾板（餐廳那面有時鐘、毛玻璃窗）' },
    'wall:9': { ...WHITE, d: '樓梯口白色矮牆' },
    'wall:10': { ...WHITE, d: '木櫃下方白牆' },
    'wall:11': { ...WHITE, d: '白色水泥矮牆' },
    'wall:12': { t: 'paint', c: '#dedad2', d: '空格下方樓板（水泥，白漆）' },
    'wall:13': { ...WHITE, f: { '+z': TOILET }, d: '木櫃／小廁所共用壁：廁所內磁磚' },
    'wall:14': { ...WHITE, c: '#ece6d8', f: { '-x': TOILET }, d: '小廁所東牆：外面米白漆、裡面磁磚' },
    'wall:15': { ...WHITE, c: '#ece6d8', f: { '-x': TOILET } },
    'wall:16': WHITE,
    // ---- 客廳
    '客廳架高木地板': { t: 'wood', c: '#a8743f', f: { '+y': { t: 'planks', c: '#a8743f', w: 0.09, dir: 'x' } }, d: '中間色橡木地板，東西向長條、板寬約 9 cm' },
    'LCD 電視櫃': { t: 'wood', c: '#d6c29a', f: { '+x': { doors: 6, hv: 0.7 } }, d: '淺色木紋長櫃，正面一排櫃門' },
    'LCD 電視（2019 照片 255）': { t: 'plastic', c: '#1c1c1e', f: { '+x': { screen: true } }, d: '黑色液晶電視' },
    '沙發（前窗下，木扶手）': { t: 'fabric', c: '#a9adb3', f: { '+x': { t: 'wood', c: '#6b4630' }, '-x': { t: 'wood', c: '#6b4630' } }, d: '淺灰布沙發坐墊，兩側深色木扶手' },
    '沙發椅背（前窗下）': { t: 'bedding', c: '#d3d2cd', c2: '#8d96a3', d: '米白底灰藍花紋靠墊' },
    '角落小茶几': { t: 'wood', c: '#5c3b26', d: '深色木小茶几' },
    '沙發（東牆，木扶手）': { t: 'fabric', c: '#8e939c', f: { '-z': { t: 'wood', c: '#6b4630' }, '+z': { t: 'wood', c: '#6b4630' } }, d: '灰色布沙發，兩端深色木扶手' },
    '沙發椅背（東牆）': { t: 'fabric', c: '#8e939c', d: '灰色布椅背' },
    '圓凳（走道）': { t: 'plastic', c: '#ece9e2', d: '白色圓凳' },
    '空氣清淨機（白）': { t: 'plastic', c: '#eeeeec', f: { '+y': { grille: { y0: 0.15, y1: 0.85 } } }, d: '白色空氣清淨機，頂部出風口' },
    '冷氣（東牆靠前窗）': { t: 'plastic', c: '#f2f1ec', f: { '-x': { grille: { y0: 0.05, y1: 0.35 } } }, d: '白色分離式冷氣' },
    '前窗斑馬簾': { t: 'blind', c: '#f1efe9', d: '白色斑馬簾' },
    '掛畫（東牆）': { t: 'wood', c: '#4a3426', f: { '-x': { picture: { fc: '#4a3426', art: '#a9bda4', art2: '#2f3b36' } } }, d: '深色木框水墨畫（淡綠底、深色筆觸）' },
    '書櫃（深色木）': { t: 'wood', c: '#4b3123', f: { '-z': { shelves: 5, books: true } }, d: '深色木開放書櫃，擺滿書' },
    '黑色展示櫃（白色底櫃）': { t: 'plastic', c: '#1f1f20', f: { '-z': { shelves: 5, items: true, back: '#2b2b2d' } }, d: '黑框展示櫃，放模型、雜物' },
    '木長凳（坐墊）': { t: 'wood', c: '#c9a46b', f: { '+y': { t: 'fabric', c: '#7d838c' } }, d: '淺色木長凳，灰色坐墊' },
    '矮木桌（東牆邊）': { t: 'wood', c: '#4f3423', d: '深色木矮桌' },
    '照片牆（南牆）': { ...PLY, c: '#caa877', f: { '-z': { gallery: 14 } }, d: '木夾板牆上掛滿小相框' },
    // ---- 客房
    '客房書桌（灰桌面）': { t: 'metal', c: '#6d6d6a', f: { '+y': { t: 'plastic', c: '#8f8f8b' } }, d: '灰色桌面、鐵腳書桌' },
    '客房雙人床': { t: 'wood', c: '#b07a40', f: { '+y': { t: 'bedding', c: '#ece6da', c2: '#c9b6a0' } }, d: '木床架，米白床單、淡花棉被' },
    '客房床頭板': { t: 'wood', c: '#a8703a', f: { '-z': { doors: 1, panel: true, hc: 'none' } }, d: '橘木色床頭板（線板造型）' },
    '客房床尾板': { t: 'wood', c: '#a8703a' },
    '白色矮櫃（床與東牆之間）': { t: 'plastic', c: '#efefec', f: { '-x': { drawers: 4 } }, d: '白色塑膠抽屜櫃' },
    '客房藍色布衣櫥': { t: 'fabric', c: '#2d3f74', c2: '#b9c3db', p: 0.12, d: '深藍色細格紋布衣櫥' },
    '客房木門（開著，靠隔間牆）': { t: 'wood', c: '#b98846', f: { '+z': { doors: 1, panel: true, hv: 0.48 }, '-z': { doors: 1, panel: true, hv: 0.48 } }, d: '木色線板門' },
    '綠色小鐵架': { t: 'metal', c: '#4f8a57', d: '綠色烤漆小鐵架' },
    // ---- 廚房、餐廳
    '流理台': { t: 'wood', c: OAK, f: { '+y': { t: 'stone', c: '#d9d8d2' }, '-x': { doors: 6, hv: 0.85 } }, d: '淺橡木色櫃門流理台，灰白檯面' },
    '水槽': { t: 'metal', c: '#a7abad', d: '不鏽鋼水槽' },
    '瓦斯爐': { t: 'metal', c: '#3a3a3a', d: '黑色檯面瓦斯爐' },
    '烘碗機（流理台下）': { t: 'plastic', c: '#262626', f: { '-x': { doors: 1, hv: 0.85 } }, d: '黑色烘碗機' },
    '抽油煙機': { t: 'metal', c: '#b9bcc0', d: '不鏽鋼抽油煙機' },
    '吊櫃（玻璃門）': { t: 'wood', c: OAK, f: { '-x': { doors: 1, glass: true, hv: 0.12 } }, d: '淺橡木色玻璃門吊櫃' },
    '吊櫃': { t: 'wood', c: OAK, f: { '-x': { doors: 4, hv: 0.12 } }, d: '淺橡木色吊櫃' },
    '冰箱（門朝南）': { t: 'metal', c: '#a9adb0', f: { '+z': { doors: 1, rows: 2, hv: 0.15 } }, d: '銀灰色雙門冰箱（上冷凍）' },
    '白色置物架（毛玻璃窗下）': { t: 'plastic', c: '#ece7d8', f: { '+z': { shelves: 3, items: true, back: '#d8d2c0' } }, d: '米白置物櫃，擺滿瓶罐' },
    '圓凳': { t: 'plastic', c: '#4a4a48', d: '深灰圓凳' },
    '餐桌': { t: 'wood', c: '#7a5232', d: '咖啡色木紋餐桌' },
    '餐桌腳': { t: 'wood', c: '#4a3020' },
    '木椅': { t: 'wood', c: '#b8875a', d: '淺木色餐椅' },
    '木椅椅背': { t: 'wood', c: '#b8875a' },
    '黑色曲木椅': { t: 'plastic', c: '#262626', d: '黑色曲木椅' },
    '黑色曲木椅椅背': { t: 'plastic', c: '#262626' },
    // ---- 樓梯、樓梯下、木櫃
    '樓梯側板（白）': { t: 'paint', c: '#eeece6', d: '白色鐵板側板' },
    '樓梯下鐵架': { t: 'metal', c: '#8f9295', d: '鍍鉻置物鐵架' },
    '微波爐': { t: 'plastic', c: '#e6e0d2', d: '米白微波爐' },
    '電風扇（立扇）': { t: 'plastic', c: '#ece6cf', d: '米白立扇' },
    '後窗窗簾': { t: 'curtain', c: '#d2c9a8', d: '米色窗簾' },
    '架高白木櫃': { t: 'paint', c: '#efe9da', f: { '+x': { doors: 2, panel: true, hv: 0.15 } }, d: '米白色線板雙門高櫃（坐在白矮牆上）' },
    'stair:0': { t: 'paint', c: '#efeee9', f: { '+y': { nose: { c: '#7d2a2a', w: 0.06, edge: 'left' } } }, d: '白色踏板，前緣暗紅止滑條' },
  };
})();
