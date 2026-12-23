import clip from './art/sample.webm?url';
import tone from './art/tone.ogg?url';
import motion from './art/motion.gif?url';
import type { Resource, Item, Kind, CoverRecord } from './port';
import blue from './art/blue.png';
import haze from './art/haze.png';
import river from './art/river.png';
import archive from './art/walk.zip?url';
export function resource(
  id: string,
  name: string,
  kind: Kind,
  admin = 'alex',
): Resource {
  return {
    id,
    name,
    kind,
    admin,
    members: ['alex', 'maya', 'grace', 'noah', 'daniel', 'oliver', 'nina'],
    power: 25,
    version: 1,
    policy: { level: 25 },
    roles: [
      { id: 'editor', name: '編輯', members: ['grace'] },
      { id: 'guest', name: '協作者', members: ['noah'] },
    ],
    messages: [],
    audit: [],
    canIcon: false,
    canWrite: false,
    unread: 0,
  };
}
export function fresh(history = false) {
  let all: Resource[] = [];
  function add(
    id: string,
    name: string,
    kind: Kind = 'chat',
    data: Partial<Resource> = {},
  ) {
    const x = { ...resource(id, name, kind), ...data };
    if (kind === 'chat') x.members = ['alex', id];
    all.push(x);
    return x;
  }
  function msg(
    x: Resource,
    sender: string,
    text: string,
    h: number,
    m: number,
    info: Partial<Item> = {},
  ) {
    x.messages.push({
      id: x.id + x.messages.length,
      sender,
      text,
      time: new Date().setHours(h, m, 0, 0),
      type: 'text',
      ...info,
    });
  }
  const pic = { url: river, type: 'photo' as const };
  const maya = add('maya', 'Maya Chen', 'chat', {
    photo: 0,
    status: 'online',
    emoji: '🎧',
    bio: '散步、看展，在城市裡找光。',
  });
  for (let i = 0; i < 40; i++)
    msg(
      maya,
      i % 4 ? 'maya' : 'alex',
      [
        '老地方見？',
        '這次想走到橋的另一邊。',
        '那裡有一家小書店。',
        '好，我帶相機。',
      ][i % 4],
      9,
      i,
      { time: Date.now() - 86400000 * (10 - Math.floor(i / 4)) + 60000 * i },
    );
  msg(maya, 'alex', '週六那組照片，妳有空傳給我嗎？', 10, 32);
  msg(maya, 'maya', '有！剛把河濱那組整理好。', 10, 36);
  msg(maya, 'maya', '河濱夕照.png', 10, 37, pic);
  msg(maya, 'maya', '最喜歡夕陽剛好落在橋上的這張。', 10, 38);
  msg(maya, 'alex', '光線好漂亮，還有原始檔嗎？', 10, 39);
  msg(maya, 'maya', '河濱散步.zip', 10, 42, {
    type: 'file',
    bytes: 18361,
    url: archive,
  });
  msg(maya, 'maya', '河邊那幾張我也放進去了。', 10, 43);
  msg(maya, 'alex', '收到了，謝謝妳！', 10, 43);
  add('harbor', 'Harbor Collective', 'group', {
    icon: 'harbor',
    bio: '設計、攝影與開發交流',
    unread: 3,
  });
  const room = add('walk', '週末走讀', 'room', {
    icon: 'room',
    bio: '每週一條步行路線，帶一本書來交換。',
    unread: 2,
  });
  msg(room, 'grace', '週日改走淡水河畔好嗎？', 9, 45);
  msg(room, 'maya', '上次傍晚經過，光線很美。', 9, 55);
  msg(room, 'maya', '河濱步道.png', 9, 56, pic);
  msg(room, 'alex', '我可以帶地圖，大家幾點方便？', 10, 4);
  msg(room, 'nina', '河濱集合地點確認了，四點在北門。', 10, 26);
  const people = [
    'Grace Yu',
    'Oliver Su',
    'Nina Huang',
    'Daniel Lee',
    'Noah Park',
    'Iris Chang',
    'Yuna Wu',
  ];
  people.forEach((name, i) => {
    if (i === 1) add('studio', 'Design Studio', 'group', { icon: 'studio' });
    if (i === 2)
      add('weekend', 'Weekend Club', 'group', { icon: 'weekend', unread: 18 });
    const x = add(name.split(' ')[0].toLowerCase(), name, 'chat', {
      photo: 2 + i,
      status: i === 2 ? 'online' : '09:35',
      emoji: i === 0 ? '🌿' : '',
      unread: i === 0 ? 2 : i === 2 ? 1 : 0,
      bio: [
        '慢跑，也喜歡收集底片。',
        '台北 / 徒步旅行',
        '寫字的人',
        '紀錄日常',
        'Graphic design',
        '音樂與旅行',
        '城市觀察',
      ][i],
    });
    msg(
      x,
      x.id,
      [
        '週末要帶哪顆鏡頭？',
        '要不要一起搭車？',
        '明天再聊吧！',
        '原來如此，謝謝！',
        '收到，晚點看',
        '十二月的展覽清單',
        '可以認識一下嗎？',
      ][i],
      10 - Math.floor(i / 2),
      18 + i,
    );
  });
  add('alex', 'Alex Lin', 'chat', {
    photo: 1,
    status: 'online',
    emoji: '☕',
    bio: '用影像記錄生活。',
    members: ['alex', 'maya'],
  }).members = ['alex', 'maya'];
  for (const [group, space, id, name, layout] of [
    ['harbor', '日常交流', 'general', '一般討論', 'text'],
    ['harbor', '日常交流', 'announce', '公告', 'notice'],
    ['harbor', '專案', 'design', 'design', 'text'],
    ['harbor', '專案', 'develop', 'development', 'text'],
    ['harbor', '創作分享', 'photos', '攝影與影片', 'media'],
    ['harbor', '創作分享', 'show', '作品展示', 'show'],
    ['harbor', '協作', 'meet', '每週會議', 'voice'],
    ['harbor', '協作', 'intro', 'introductions', 'text'],
    ['studio', '創作', 'gallery', '作品集', 'show'],
    ['weekend', '戶外', 'hike', '健行', 'text'],
  ]) {
    const c = add(id, name, 'channel', {
      group,
      space,
      layout,
      semi: id === 'intro',
      // Local channel role, independent of the organization's administrators.
      ...(layout === 'notice' && {
        policy: { level: 25, 'editor:send_messages': true },
      }),
      unread: id === 'general' ? 2 : id === 'design' || id === 'hike' ? 1 : 0,
    });
    if (id === 'design') {
      msg(c, 'maya', '新版首頁整理好了，大家幫忙看看。', 10, 38);
      msg(c, 'maya', '首頁素材.zip', 10, 38, {
        type: 'file',
        bytes: 18361,
        url: archive,
      });
      msg(c, 'alex', '封面換成上週在河邊拍的那張呢？', 10, 39);
      msg(c, 'noah', '這一張嗎？河濱的光線很適合。', 10, 40);
      msg(c, 'noah', '橋上的日落.png', 10, 40, pic);
      msg(c, 'alex', '對，就是這張！', 10, 41);
    } else if (layout === 'media')
      for (const [i, url] of [river, blue, haze].entries())
        msg(
          c,
          ['maya', 'noah', 'grace'][i],
          ['橋上的光', '潮汐', '岸邊薄霧'][i],
          10,
          9 + i,
          { ...pic, url },
        );
    else if (layout === 'show') msg(c, 'maya', '冬日的河岸', 10, 12, pic);
    else {
      msg(c, 'grace', '這週六的走讀照常舉行。', 9, 42);
      msg(
        c,
        'noah',
        id === 'meet' ? '我準備好分享畫面了。' : '集合時間提早了 10 分鐘。',
        10,
        2,
      );
    }
  }
  // Stable sample ids keep existing bookmarks and replies intact.
  const scenes: Record<string, string[][]> = {
    grace: [
      ['底片沖好了。下班後去拿？', '我六點到暗房。', '幫你留一張接觸印樣。'],
      ['咖啡店的窗邊很適合拍人像。', '下雨的話就在裡面拍吧。', '我帶反光板。'],
      ['早上的光線比較柔和。', '那就約在八點半。', '我會帶兩台相機。'],
    ],
    walk: [
      [
        '下週讀哪本書？',
        '我想讀城市散文。',
        '帶一本交換好嗎？',
        '好，我有兩本。',
      ],
      ['渡船頭在整修。', '改在老街入口等。', '我來更新路線。', '記得帶水！'],
      [
        '昨天走完了北段。',
        '坡度如何？',
        '平緩，最後一段有階梯。',
        '那我帶登山杖。',
      ],
      [
        '有誰想先吃早餐？',
        '市場七點就開了。',
        '一起去吧。',
        '我從捷運站走過去。',
      ],
    ],
    general: [
      ['星期五討論展場動線。', '需要印圖嗎？', '我會帶平面圖。'],
      ['海報打樣到了。', '紙張的顏色有偏嗎？', '自然光下看起來很接近。'],
      ['有人要一起佈展嗎？', '午餐後我可以。', '我帶工具箱。'],
    ],
    hike: [
      ['山徑上的落葉清完了。', '這次走環線嗎？', '好，在涼亭休息。'],
      ['山上風大，帶件外套。', '我多帶幾件雨衣。', '謝謝，明早見。'],
    ],
    oliver: [
      ['下次去看海吧。', '想搭火車還是開車？', '搭火車，可以在小站下車。'],
      ['查到早班車了。', '我去買早餐。', '一杯黑咖啡就好。'],
    ],
  };
  for (const [key, days] of Object.entries(scenes)) {
    const thread = all.find((a) => a.id === key)!;
    days.forEach((lines, d) =>
      lines.forEach((line, i) => {
        const sender =
          thread.kind === 'chat'
            ? i % 2
              ? 'alex'
              : key
            : ['grace', 'alex', 'maya', 'nina'][i];
        msg(thread, sender, line, 0, 0, {
          id: 'sample-' + key + '-' + d + '-' + i,
          time: new Date().setHours(
            8 + d * 2 - 24 * (days.length - d),
            12 + i * 4,
            0,
            0,
          ),
        });
      }),
    );
    thread.messages.sort((a, b) => a.time - b.time);
  }
  if (history) {
    const demo: [Item['type'], string, string?][] = [
      ['text', '河岸集合'],
      ['file', '河岸步道.zip', archive],
      ['photo', '河岸夕照.png', river],
      ['movie', '河岸測試片.webm', clip],
      ['gif', '河岸動圖.gif', motion],
      ['audio', '河岸語音測試.ogg', tone],
      ['music', '河岸試音.ogg', tone],
      ['link', 'https://example.org/river'],
      ['location', '河岸入口 · 25.04, 121.51'],
      ['poll', '河岸出發時段'],
      ['relay', '河岸報名'],
    ];
    for (let day = 0; day < 12; day++)
      demo.forEach(([type, label, url], i) => {
        const a = all.find(
          (x) => x.id === ['maya', 'walk', 'grace'][(day + i) % 3],
        )!;
        msg(a, a.kind === 'room' ? 'alex' : a.id, label, 0, 0, {
          type,
          url,
          caption: '河岸 · ' + (12 - day),
          time: new Date().setHours(17 - day * 24, i, 0, 0),
          ...(type === 'poll'
            ? { options: ['早上', '下午'], votes: {} }
            : type === 'relay'
              ? { options: [], votes: {} }
              : {}),
        });
      });
    for (const a of all) a.messages.sort((a, b) => a.time - b.time);
  }
  return {
    all,
    prefs: {
      alex: {
        'draft:oliver': '我們先在捷運站碰面',
        pins: ['maya', 'harbor'],
        archived: ['yuna'],
        muted: ['studio', 'weekend'],
        tags: [
          { name: '工作', items: ['harbor', 'studio', 'noah'] },
          { name: '週末', items: ['walk', 'weekend', 'grace'] },
        ],
      },
    } as Record<string, Record<string, any>>,
    views: {} as Record<string, Record<string, Record<string, 1 | 2>>>,
    covers: {} as Record<string, CoverRecord>,
    done: {} as Record<string, string>,
  };
}
