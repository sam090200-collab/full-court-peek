// 每個動作取自哪一段動作捕捉。from/to 是原始秒數；speed 是播放倍率；mirror 左右對調；
// lift：騰空高度的倍率（遊戲自己會移動角色，動作本身不要跳太高）；head：頭轉動的幅度（1 = 原樣，小一點比較不會東張西望）；arms：手臂改用程式寫的姿勢（見 convert-mocap.mjs）
// touch：[原始秒數, 哪隻手碰到球（0 右 1 左）]，遊戲用它算球的彈跳；path：保留移動軌跡（過人用）；drop：整段往下放（髖高的比例）
const spin = { file: '102_12', from: 0.06, to: 1.38, speed: 1.1, face: 'travel', path: 1, touch: [[0.2, 0], [0.62, 0], [1.02, 0], [1.36, 0]] };
const burst = { file: '102_14', from: 0.06, to: 1.5, speed: 1.2, face: 'travel', path: 1, touch: [[0.14, 0], [0.47, 1], [0.82, 0], [1.14, 1], [1.46, 0]] };
const double = { file: '102_31', from: 0.4, to: 1.84, speed: 1.2, face: 'travel', path: 1, touch: [[0.5, 0], [0.78, 1], [1.14, 0], [1.3, 1], [1.7, 0]] };
const shuffle = { file: '102_27', from: 0.7, to: 1.17, loop: 1, blend: 0.14 }, side = { file: '06_08', from: 2.15, to: 2.83, loop: 1, blend: 0.18, touch: [[2.52, 0]] };
export const MOCAP_CLIPS = {
  // 站著、走動
  ready: { file: '77_02', from: 2.73, to: 7.52, loop: 1, blend: 0.8, head: 0.25 },
  jog: { file: '16_35', from: 0.32, to: 1.12, loop: 1, blend: 0.14, face: 'travel' },
  // 起跳（封阻、灌籃的時間點都對著這兩個動作調過，最高點要落在 1.0 秒和 0.34 秒）
  jump: { file: '16_03', from: 0.8, to: 2.96, lift: 0.45 },
  runjump: { file: '75_02', from: 0.5, to: 0.95, speed: 0.5, lift: 0.9 },
  // 教練：指揮、講話、爭論、歡呼；板凳球員鼓掌
  direct: { file: '19_08', from: 0.6, to: 6, loop: 1, blend: 0.8, head: 0.4 },
  talk: { file: '19_08', from: 5.6, to: 13.4, loop: 1, blend: 0.8, head: 0.6 },
  argue: { file: '80_48', from: 0.65, to: 8.78, loop: 1, blend: 0.6, head: 0.5 },
  cheer: { file: '79_69', from: 3.1, to: 6 }, defeated: { file: '79_71', from: 3.6, to: 9, head: 0.8 },
  clap: { file: '77_02', from: 4, to: 6.34, loop: 1, blend: 0.5, head: 0.25, arms: 'clap' },
  // 跑、運球走
  run: { file: '102_10', from: 0.02, to: 0.65, loop: 1, blend: 0.14, face: 'travel' },
  runball: { file: '102_05', from: 0.02, to: 0.64, loop: 1, blend: 0.14, face: 'travel', touch: [[0.12, 0]] },
  walkball: { file: '06_02', from: 3.17, to: 4.18, loop: 1, blend: 0.2, face: 'travel', touch: [[3.27, 0]] },
  sideballL: side, sideballR: { ...side, mirror: 1 },
  dribble: { file: '06_12', from: 5.1, to: 5.83, loop: 1, blend: 0.2, touch: [[5.17, 0]] },
  // 防守
  guard: { file: '102_24', from: 1.75, to: 2.45, speed: 0.8, loop: 1, blend: 0.3 },
  slideR: shuffle, slideL: { ...shuffle, mirror: 1 },
  // 過人
  spinL: spin, spinR: { ...spin, mirror: 1 }, burstL: burst, burstR: { ...burst, mirror: 1 }, doubleL: double, doubleR: { ...double, mirror: 1 },
  // 出手
  jumpshot: { file: '124_05', from: 3.05, to: 4.35 }, layup: { file: '124_06', from: 3.02, to: 3.85 },
  // 慶祝
  happy: { file: '79_69', from: 0.85, to: 5.6, speed: 1.6 },
  hop: { file: '49_02', from: 1.15, to: 3.9, speed: 1.05 }, pump: { file: '13_14', from: 9.2, to: 13.1, speed: 1.4 },
  grooveA: { file: '111_05', from: 0.5, to: 4.4, speed: 1.4, faceAt: 2.2 }, grooveB: { file: '113_04', from: 2.4, to: 5.2, speed: 1.2, faceAt: 3.6 },
  chicken: { file: '18_15', from: 2.4, to: 5.6, speed: 1.3, turn: 0.5 }, spinhop: { file: '83_61', from: 1.35, to: 3.1, speed: 1 },
  kicks: { file: '90_30', from: 4.15, to: 8.2, speed: 1.4, drop: 0.14 },
  // 懊惱
  facepalm: { file: '79_71', from: 0.6, to: 3.4, speed: 1.2 }, throwarms: { file: '18_10', from: 3.5, to: 5.6, speed: 1.1 },
};
