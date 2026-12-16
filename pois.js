/* ============================================================
   附近 1km 有興趣 — 五朝起機 IG 群組分享（方案 B · 卡片軌）
   數據：群組 162 條訊息入面 63 條分享連結整理
   慣例：g = { 群組key: 距離km }  ·  d=0 表示就喺現場/夜市內
   ============================================================ */
(function () {
  'use strict';

  var CATS = {
    food:    ['食',    '🍜'],
    shop:    ['舖頭',  '🛍'],
    sight:   ['景點',  '🏮'],
    cafe:    ['飲品',  '☕'],
    bar:     ['酒吧',  '🍸'],
    market:  ['夜市',  '🌃'],
    exp:     ['體驗',  '🎯'],
    link:    ['延伸',  '🔗']
  };

  var GROUPS = {
    airbnb:  '昌吉街 Airbnb',
    dadao:   '大稻埕・迪化街',
    kaihui:  '果然匯・新光站前',
    xinji:   '忻鮨壽司・萬華',
    ximen:   '西門町',
    xiaodu:  '小杜麵館・大安',
    yensan:  '延三／寧夏夜市',
    station: '台北車站',
    jiufen:  '九份老街',
    xinyi:   '信義區・[tei]',
    dtf:     '鼎泰豐・南西店'
  };

  var POIS = [
    /* ---- 迪化街一帶（多站共用）---- */
    {n:'林合發油飯', c:'food', a:'永樂市場・迪化街一段21號', g:{dadao:0, yensan:0.94}, s:'大稻埕9攤／老字號片'},
    {n:'林良號潤餅', c:'food', a:'永樂市場內', g:{dadao:0, yensan:0.94}, s:'大稻埕9攤片'},
    {n:'漁匠甘霖（海鮮丼）', c:'food', a:'永樂市場內', g:{dadao:0, yensan:0.94}, s:'大稻埕9攤片'},
    {n:'丸隆生魚行', c:'food', a:'永樂市場內', g:{dadao:0, yensan:0.94}, s:'老字號／City Walk 片'},
    {n:'迪化街純正麥芽餅', c:'food', a:'迪化街一段・近永樂市場', g:{dadao:0.04}, s:'大稻埕吃貨片'},
    {n:'迪化街古早味蚵嗲', c:'food', a:'民樂街47號', g:{dadao:0.06, yensan:0.93}, s:'大稻埕9攤片'},
    {n:'姚德和青草號', c:'cafe', a:'民樂街57號', g:{dadao:0.06, yensan:0.91}, s:'老字號片'},
    {n:'PuffuMomo 餅乾泡芙', c:'food', a:'迪化街一段48號・城隍廟斜對面', lim:'週四至日限定', g:{dadao:0.07, yensan:0.92}, s:'泡芙專門店片'},
    {n:'永昌傳統豆花店', c:'food', a:'永昌街9號', g:{dadao:0.08, yensan:0.86}, s:'大稻埕9攤片'},
    {n:'江牛樓（牛肉麵）', c:'food', a:'民樂街6號', g:{dadao:0.11, yensan:0.84}, s:'約會路線／美食全攻略片'},
    {n:'加福奇士蛋糕', c:'food', a:'延平北路二段72號', g:{dadao:0.15, yensan:0.84}, s:'大稻埕吃貨／City Walk 片'},
    {n:'妙口四神湯．肉包', c:'food', a:'民生西路388號・霞海城隍廟附近', g:{dadao:0.22, yensan:0.73}, s:'大稻埕9攤／老字號片'},
    {n:'賓王大飯店「玩具基地」', c:'shop', a:'南京西路163號', lim:'週二多店公休', x:'十幾間玩具店', g:{dadao:0.29, kaihui:0.90, station:0.81, dtf:0.84}, s:'玩具基地片'},
    {n:'小島裡 cafe（SIDOLI）', c:'cafe', a:'長安西路245號', g:{dadao:0.32, kaihui:0.77, station:0.73, dtf:0.68}, s:'快閃台北／美食全攻略片'},
    {n:'大稻埕魯肉飯', c:'food', a:'長安西路220巷17號', g:{dadao:0.61, kaihui:0.53, station:0.43, dtf:0.68}, s:'魯肉飯專門／快閃台北片'},
    {n:'葉家肉粥', c:'food', a:'保安街49巷17號・慈聖宮廟口', g:{airbnb:0.63, dadao:0.62, yensan:0.35}, s:'大稻埕約會路線片'},
    {n:'許仔豬腳麵線', c:'food', a:'保安街49巷・慈聖宮廟口', g:{airbnb:0.63, dadao:0.62, yensan:0.35}, s:'大稻埕約會路線片'},
    {n:'老阿伯胖魷羹', c:'food', a:'迪化街一段226號', g:{airbnb:0.72, dadao:0.54, yensan:0.43}, s:'大稻埕9攤片'},
    {n:'導演的豆花店', c:'food', a:'迪化街一段224巷24號', g:{airbnb:0.77, dadao:0.54, yensan:0.49}, s:'大稻埕約會路線片'},
    {n:'李日勝烏魚子', c:'food', a:'迪化街一段203號', x:'伴手禮之選', g:{airbnb:0.74, dadao:0.52, yensan:0.45}, s:'大稻埕9攤片'},
    {n:'陳家草莓大福', c:'food', a:'迪化街一段244號', g:{airbnb:0.68, dadao:0.59, yensan:0.39}, s:'大稻埕9攤片'},
    {n:'明峯摃丸', c:'food', a:'迪化街一段314號', g:{airbnb:0.52, dadao:0.78, yensan:0.25}, s:'大稻埕9攤片'},
    {n:'重慶郭魚湯', c:'food', a:'大橋頭站附近（片中冇門牌）', q:'B', g:{airbnb:1}, s:'大稻埕 City Walk 片'},
    {n:'台灣新文化運動紀念館', c:'sight', a:'寧夏路87號', g:{airbnb:0.80, dadao:0.68, yensan:0.60, dtf:0.99}, s:'大稻埕 City Walk 片'},
    {n:'元信參藥行', c:'shop', a:'迪化街一段140號', g:{airbnb:0.96, dadao:0.29, yensan:0.67}, s:'大稻埕 City Walk 片'},
    {n:'Aki Matcha Bar', c:'cafe', a:'迪化街一帶（冇門牌）', q:'B', g:{airbnb:1, dadao:0.3}, s:'大稻埕吃貨／City Walk 片'},
    {n:'品 PIN THÉ（茶飲）', c:'cafe', a:'迪化街一帶（冇門牌）', q:'B', g:{airbnb:1, dadao:0.3}, s:'大稻埕吃貨片'},
    {n:'郭怡美書店', c:'shop', a:'迪化街一帶・百年老宅（冇門牌）', q:'B', g:{airbnb:1, dadao:0.35}, s:'大稻埕 City Walk 片'},
    {n:'八十八良葉舍（抹茶外帶）', c:'cafe', a:'迪化街一帶（冇門牌）', q:'B', g:{airbnb:1, dadao:0.35}, s:'大稻埕 City Walk 片'},
    {n:'迪化半日茶屋（陶藝＋茶）', c:'exp', a:'迪化街一帶', lim:'要預約', q:'B', g:{airbnb:1, dadao:0.4}, s:'大稻埕約會路線片'},
    {n:'大稻埕碼頭・河濱（睇日落）', c:'sight', a:'民生西路底・河濱', g:{dadao:0.45}, s:'快閃台北片'},
    {n:'寧夏夜市攤檔群（11 攤推介）', c:'link', a:'寧夏路一帶', x:'圓環邊蚵仔煎等 11 攤 — 詳情喺 Day 2 延三／寧夏夜市站', g:{dadao:0.5, dtf:0.74}, s:'寧夏夜市街訪片'},
    {n:'赤峰街小店群（約 10 間）', c:'shop', a:'赤峰街', x:'PAR STORE・舊目立屋・台北您好百貨・古著×2・19991232・ONE MUSIC 黑膠・皿室・SNAPPP', g:{dadao:0.85, station:0.86, dtf:0.37}, s:'赤峰街逛街／快閃台北片'},

    /* ---- 果然匯・台北車站一帶 ---- */
    {n:'晴喜摘 中正南陽店（椰汁冰）', c:'food', a:'南陽街', g:{kaihui:0.16, station:0.28, ximen:0.99}, s:'快閃台北片'},
    {n:'御私藏 Cozy Tea Loft', c:'cafe', a:'台北車站 K 地下街・忠孝西路一段49號', g:{kaihui:0.17, station:0, dtf:0.74}, s:'台北車站手搖片'},
    {n:'真館 진관 韓式湯飯', c:'food', a:'漢口街二段34巷15、17號・老天祿旁巷', g:{kaihui:0.80, ximen:0.38, station:0.92}, s:'真館片'},
    {n:'ADDICT 沉癮早午餐', c:'food', a:'中山北路一段73號', g:{kaihui:0.81, station:0.66, dtf:0.25}},
    {n:'米滋崎 南西店（楓糖布丁乳酪）', c:'food', a:'南京西路12號 B2・新光三越南西一館', g:{kaihui:0.90, station:0.74, dtf:0}, s:'米滋崎片'},
    {n:'爆汁老上海生煎 中山總店', c:'food', a:'中山北路一段105巷4-9號', g:{kaihui:0.92, station:0.77, dtf:0.25}},
    {n:'CHILL 憩 Bar', c:'bar', a:'寧夏路22之2號・寧夏夜市內', g:{kaihui:0.98, yensan:0, station:0.86}, s:'寧夏夜市街訪片'},
    {n:'Tart Club 蛋塔俱樂部', c:'food', a:'承德路二段53巷13號・中山站旁巷', x:'聖誕限定蛋塔', g:{station:0.92, dtf:0.41}, s:'蛋塔片'},
    {n:'王媽媽早餐店', c:'food', a:'中原街19號', x:'40 幾年老字號', g:{dtf:0.89}, s:'早餐店片'},
    {n:'爸媽睡了復古電玩喫茶', c:'exp', a:'赤峰街49巷18號', x:'低消 $200 任玩紅白機到 Game Boy', g:{dtf:0.39}, s:'電玩喫茶片'},

    /* ---- 忻鮨・萬華／西門町 ---- */
    {n:'毓鮨割烹 貴陽店', c:'food', a:'貴陽街二段39號', x:'$1,380／17 道 omakase・八年冇加價', g:{xinji:0.46, ximen:0.31}, s:'毓鮨片'},
    {n:'龍山寺', c:'sight', a:'廣州街211號', g:{xinji:0.2}, s:'台北必做10件事圖文'},
    {n:'西門紅樓', c:'sight', a:'成都路10號', x:'文創基地・20+ 小店', g:{ximen:0}, s:'西門紅樓片'},
    {n:'老天祿（滷味）', c:'food', a:'武昌街二段・真館隔籬', x:'群組有人話「我想食佢滷味」', g:{ximen:0}, s:'真館片'},

    /* ---- 小杜麵館・大安 ---- */
    {n:'竣師傅牛肉麵', c:'food', a:'大安路一段52巷24號', g:{xiaodu:0.16}},
    {n:'annyoung cafe', c:'cafe', a:'延吉街70巷5弄2號', g:{xiaodu:0.90}},

    /* ---- 寧夏夜市攤檔 ---- */
    {n:'圓環邊蚵仔煎', c:'market', a:'寧夏路46號', x:'1965 老店・必比登', g:{yensan:0}, s:'蚵仔煎片'},
    {n:'林振櫃燒麻糬', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'快閃台北片'},
    {n:'寧夏鹽酥雞', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市街訪片'},
    {n:'馥陽鍋貼', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市街訪片'},
    {n:'柴進來雞蛋糕', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市街訪片'},
    {n:'林記麻辣臭豆腐', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市街訪片'},
    {n:'醬爆脆皮魷魚', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市二訪片'},
    {n:'三星蔥肉卷', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市二訪片'},
    {n:'雅米花生捲冰淇淋', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市二訪片'},
    {n:'夜市炸雞王', c:'market', a:'寧夏夜市內', g:{yensan:0}, s:'寧夏夜市二訪片'},

    /* ---- 九份老街 ---- */
    {n:'阿柑姨芋圓', c:'food', a:'老街內・中山巷5號', g:{jiufen:0.21}, s:'九份獨旅片'},
    {n:'石頭貓（石頭彩繪＋貓文創）', c:'shop', a:'豎崎路4號', g:{jiufen:0.27}, s:'九份在地人推介片'},
    {n:'貓十五義式冰淇淋', c:'cafe', a:'輕便路129-3號2樓', g:{jiufen:0.29}, s:'九份在地人推介片'},
    {n:'九金店（蜂巢糕伴手禮）', c:'shop', a:'基山街14號', g:{jiufen:0.42}, s:'九份在地人推介片'},
    {n:'hima cafe 暇・咖啡', c:'cafe', a:'老街內・「九份派出所」站落車上樓梯', x:'二樓睇海景', g:{jiufen:0}, s:'九份獨旅片'},
    {n:'意象陶坊', c:'shop', a:'九份老街一帶（冇門牌）', q:'B', g:{jiufen:0}, s:'九份在地人推介片'},

    /* ---- 信義區 ---- */
    {n:'ACDC Taipei（餐酒館）', c:'bar', a:'基隆路一段396號・近101/世貿', g:{xinyi:0.43}, s:'信義區餐酒館片'},
    {n:'Bar Pine 松', c:'bar', a:'文昌街138號', g:{xinyi:0.48}, s:'酒吧三選片'},
    {n:'湘八老（台菜）', c:'food', a:'安和路二段74巷8號', lim:'要訂位', x:'富貴雙方・芋頭米粉湯・臭豆腐', g:{xinyi:0.64}, s:'湘八老片'},
    {n:'台北101', c:'sight', a:'信義路五段7號', g:{xinyi:0.75}, s:'台北必做10件事圖文'},
    {n:'松阪亭別邸（壽喜燒）', c:'food', a:'安和路一段49巷3號', x:'啱啱過 1km 邊緣參考', g:{xinyi:1.03}, s:'邊緣參考'},
    {n:'天吉鐵板燒 延吉店', c:'food', a:'延吉街126巷', x:'啱啱過 1km 邊緣參考', g:{xinyi:1.03}, s:'邊緣參考'}
  ];

  POIS.forEach(function (p, i) { p.idx = i; });

  /* ---------- 以下係渲染器 ---------- */

  var WKEY = 'tw2027_wishlist';
  var wish = {};
  try { wish = JSON.parse(localStorage.getItem(WKEY) || '{}'); } catch (e) { wish = {}; }
  function saveWish() { try { localStorage.setItem(WKEY, JSON.stringify(wish)); } catch (e) {} }

  function walkMin(km) { return km <= 0 ? 0 : Math.max(2, Math.round(km * 13)); }
  function esc(s) { return String(s).replace(/&/g, '&').replace(/</g, '<'); }
  function distText(km) {
    if (km === 0) return '就在現場';
    if (km >= 1) return '約 1km';
    return km.toFixed(2) + 'km';
  }

  function cardHTML(p, key) {
    var cat = CATS[p.c] || CATS.food;
    var km = p.g[key];
    var id = key + '::' + p.n;
    var starred = !!wish[id];
    return '' +
      '<div class="poi-card' + (p.q ? ' poi-q' : '') + '" data-poi="' + esc(id) + '">' +
        '<button class="poi-star' + (starred ? ' on' : '') + '" aria-label="想去">' + (starred ? '★' : '☆') + '</button>' +
        '<div class="poi-photo"><span class="poi-emoji">' + cat[1] + '</span><img src="poi-img/' + p.idx + '.jpg" alt="" onerror="this.remove()"></div>' +
        '<div class="poi-info">' +
          '<strong class="poi-name">' + esc(p.n) + '</strong>' +
          '<span class="poi-cat">' + cat[0] + '</span>' +
          '<span class="poi-dist">' + distText(km) + (km > 0 && km < 1 ? ' · 行 ' + walkMin(km) + ' 分' : '') + '</span>' +
          (p.lim ? '<span class="poi-lim">' + esc(p.lim) + '</span>' : '') +
        '</div>' +
      '</div>';
  }

  function railHTML(key) {
    var list = POIS.filter(function (p) { return p.g && p.g[key] != null; })
                   .sort(function (a, b) { return a.g[key] - b.g[key]; });
    if (!list.length) return '';
    var starredN = list.filter(function (p) { return wish[key + '::' + p.n]; }).length;
    return '' +
      '<div class="poi-rail" data-rail="' + key + '">' +
        '<div class="poi-rail-head">' +
          '<span class="poi-rail-title">📍 1km 內有興趣（五朝起機群組推介）</span>' +
          '<span class="poi-rail-n">' + list.length + ' 個提議' + (starredN ? ' · ★' + starredN : '') + '</span>' +
          '<span class="poi-rail-hint">⟷ 橫向掃</span>' +
        '</div>' +
        '<div class="poi-scroll">' + list.map(function (p) { return cardHTML(p, key); }).join('') + '</div>' +
      '</div>';
  }

  function emptyHTML() {
    return '<div class="poi-rail poi-empty">' +
      '<span>🌱 群組入面冇人分享過呢一帶 1km 內嘅店 — 呢站以風景同行程內容為主</span></div>';
  }

  function sheetHTML(p, key) {
    var cat = CATS[p.c] || CATS.food;
    var km = p.g[key];
    var id = key + '::' + p.n;
    var starred = !!wish[id];
    return '' +
      '<div class="poi-sheet" role="dialog" aria-label="' + esc(p.n) + '">' +
        '<button class="poi-sheet-x" aria-label="關閉">✕</button>' +
        '<div class="poi-sheet-photo"><span class="poi-emoji">' + cat[1] + '</span><img src="poi-img/' + p.idx + '.jpg" alt="" onerror="this.remove()"></div>' +
        '<h3>' + esc(p.n) + '</h3>' +
        '<p class="poi-sheet-row">' + cat[1] + ' ' + cat[0] + ' · ' + distText(km) + (km > 0 && km < 1 ? ' · 行 ' + walkMin(km) + ' 分鐘' : '') + '</p>' +
        '<p class="poi-sheet-row">🏠 ' + esc(p.a || '—') + (p.q === 'B' ? ' <span class="poi-tag">冇門牌・見到先認</span>' : '') + '</p>' +
        (p.lim ? '<p class="poi-sheet-row">⚠️ ' + esc(p.lim) + '</p>' : '') +
        (p.x ? '<p class="poi-sheet-row">💬 ' + esc(p.x) + '</p>' : '') +
        (p.s ? '<p class="poi-sheet-src">出處：五朝起機群組分享 — ' + esc(p.s) + '</p>' : '') +
        '<div class="poi-sheet-btns">' +
          '<button class="btn poi-want' + (starred ? ' on' : '') + '" data-poi="' + esc(id) + '">' + (starred ? '★ 已想去' : '☆ 想去') + '</button>' +
          (p.a && p.q !== 'B' ? '<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.n + ' ' + p.a) + '">🧭 導航</a>' : '') +
        '</div>' +
      '</div>';
  }

  var sheetWrap = null;
  function openSheet(p, key) {
    if (!sheetWrap) {
      sheetWrap = document.createElement('div');
      sheetWrap.className = 'poi-sheet-wrap';
      sheetWrap.addEventListener('click', function (ev) {
        if (ev.target === sheetWrap || ev.target.classList.contains('poi-sheet-x')) closeSheet();
        if (ev.target.classList.contains('poi-want')) toggleStar(ev.target.getAttribute('data-poi'), ev.target);
      });
      document.body.appendChild(sheetWrap);
    }
    sheetWrap.innerHTML = sheetHTML(p, key);
    sheetWrap.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    if (!sheetWrap) return;
    sheetWrap.classList.remove('show');
    document.body.style.overflow = '';
  }

  function toggleStar(id, btn) {
    wish[id] = !wish[id];
    if (!wish[id]) delete wish[id];
    saveWish();
    var on = !!wish[id];
    if (btn) {
      btn.classList.toggle('on', on);
      btn.textContent = on ? '★ 已想去' : '☆ 想去';
    }
    var railKey = id.split('::')[0];
    var card = document.querySelector('.poi-card[data-poi="' + id.replace(/"/g, '\\"') + '"]');
    if (card) {
      var star = card.querySelector('.poi-star');
      star.classList.toggle('on', on);
      star.textContent = on ? '★' : '☆';
    }
    var rail = document.querySelector('.poi-rail[data-rail="' + railKey + '"]');
    if (rail) {
      var n = 0;
      document.querySelectorAll('.poi-card .poi-star.on').forEach(function () {});
      var cards = rail.querySelectorAll('.poi-card');
      var cnt = 0;
      cards.forEach(function (c) { if (c.querySelector('.poi-star.on')) cnt++; });
      var badge = rail.querySelector('.poi-rail-n');
      badge.textContent = cards.length + ' 個提議' + (cnt ? ' · ★' + cnt : '');
    }
  }

  function byName(key, name) {
    return POIS.filter(function (p) { return p.g && p.g[key] != null && p.n === name; })[0];
  }

  function render() {
    document.querySelectorAll('[data-pois]').forEach(function (el) {
      var key = el.getAttribute('data-pois');
      var body = el.querySelector('.stop-body');
      if (!body) return;
      if (key === 'none') {
        if (!body.querySelector('.poi-empty')) body.insertAdjacentHTML('beforeend', emptyHTML());
        return;
      }
      if (!body.querySelector('.poi-rail')) body.insertAdjacentHTML('beforeend', railHTML(key));
    });

    document.querySelectorAll('.poi-scroll').forEach(function (scroll) {
      scroll.addEventListener('click', function (ev) {
        var card = ev.target.closest('.poi-card');
        var rail = ev.target.closest('.poi-rail');
        if (!card || !rail) return;
        var key = rail.getAttribute('data-rail');
        var name = card.getAttribute('data-poi').split('::')[1];
        var p = byName(key, name);
        if (p) openSheet(p, key);
      });
    });

    document.querySelectorAll('.poi-scroll').forEach(function (scroll) {
      scroll.addEventListener('click', function (ev) {
        if (ev.target.classList.contains('poi-star')) {
          ev.stopPropagation();
          toggleStar(ev.target.closest('.poi-card').getAttribute('data-poi'));
        }
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
