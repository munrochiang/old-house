// 台中舊家 3D 模型資料（從 VR180 照片量測，單位：公尺）
// 座標：x 由西牆往東，z 由房子正面往後（往南），y 往上。2F 正面在 z = 0、後牆在 z = 11.5；3F 正面內退到 z = 0.25，前面陽台外推到 z ≈ −1.14（比 2F 外牆多出約 1 m）。
// 每層樓的牆、家具、拍攝點在 floors/1F.js、2F.js、3F.js；這裡只放共用的尺寸和小工具。
window.OH = (() => {
  const W = 3.77;
  const T = 0.1;     // 隔間牆厚
  const EXT = 0.14;  // 外牆厚
  // box：x、z、y 都是 [起, 迄]；extra 可放 n（名稱）、glass（玻璃）、cyl（圓柱，半徑取 x/z 較短邊的一半）、
  //      rot（繞盒子中心的垂直軸轉幾度；從上往下看、北在上，逆時針為正）
  const box = (x, z, y, c, extra = {}) => ({ x, z, y, c, ...extra });
  const COL = {
    wall: '#ece8e1', wood: '#c9a46b', woodDark: '#7a5534', ply: '#d9bf8f', glass: '#9cc9e8',
    yellow: '#e8c34a', lilac: '#bba6dc', white: '#f4f2ee', blue: '#2f4f8f', red: '#b5413a', gray: '#9a9a9a',
  };
  // 外牆（含正面、後面）
  const shell = (z0, z1, h, openFront = false) => [
    box([-EXT, 0], [z0, z1], [0, h], COL.wall, { ext: true }),
    box([W, W + EXT], [z0, z1], [0, h], COL.wall, { ext: true }),
    ...(openFront ? [box([-EXT, W + EXT], [z0 - EXT, z0], [2.45, h], COL.gray, { ext: true })]
                  : [box([-EXT, W + EXT], [z0 - EXT, z0], [0, h], COL.wall, { ext: true })]),
    box([-EXT, W + EXT], [z1, z1 + EXT], [0, h], COL.wall, { ext: true }),
  ];
  const stair = (x, z, h0, h1, dir, n, c = COL.white) => ({ x, z, h0, h1, dir, n, c });
  return { W, T, EXT, box, COL, shell, stair, floors: {}, vps: {}, mats: {} };
})();

// 拍攝點：x, z（該層座標），h＝相機離該層地板高度，heading（0 北／正面、90 東、180 南、270 西），photos＝同一位置的照片編號
Object.defineProperty(window, 'MODEL', {
  get: () => ({
    W: OH.W,
    floors: ['1F', '2F', '3F'].map(k => OH.floors[k]).filter(Boolean),
    vps: ['3F', '2F', '1F'].flatMap(k => OH.vps[k] || []),
  }),
});
