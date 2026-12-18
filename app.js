// All organizations, terms, and dates below are illustrative.
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const asset = (n) => window.images?.[n] || "assets/" + n + ".webp";
const pic = (n, alt = "") =>
  '<img src="' +
  asset(n) +
  '" alt="' +
  esc(alt) +
  '" class="photo p' +
  n +
  '">';
const icon = (name, size = 18) =>
  `<svg class="icon i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const logo = `<svg viewBox="0 0 52 42" aria-hidden="true"><g transform="rotate(-30 25 21)" fill="currentColor"><path d="M30 3C19 3 10 14 3 15h12L0 22h13l-8 5c15-1 13 12 25 12a18 18 0 0 0 0-36Z"/><g stroke="white" stroke-width="2.9" fill="none"><path d="M19 8c15 6 13 21 1 27M43 9c-11 6-11 19 0 24"/></g></g></svg><b>RallyLink</b>`;
const verified =
  '<span class="verified" title="已核验" aria-label="已核验">' +
  icon("badge-check", 16) +
  "</span>";
const forms = ["实物赞助", "现金赞助", "服务赞助", "优惠权益", "其他合作"];
const types = [
  "日常球局",
  "网球比赛",
  "网球社交",
  "网球体验",
  "网球旅行",
  "观赛活动",
  "品牌联名活动",
  "其他",
];
const orgs = [
  [
    "西湖网球社",
    "杭州",
    "westlake.svg",
    "#136047",
    386,
    12,
    "在西湖边打球，也在球场上交朋友。每周组织双打和女子网球活动。",
    1,
  ],
  [
    "ACE 网球俱乐部",
    "上海",
    "ace.svg",
    "#174bad",
    520,
    16,
    "面向业余球友的城市网球俱乐部，每月举办积分赛和主题训练营。",
    2,
  ],
  [
    "Tenora 网球旅行",
    "墨尔本",
    "tenora.svg",
    "#d46842",
    260,
    8,
    "以网球为线索，带球友走进不同城市，在旅行中体验当地球场。",
    3,
  ],
  [
    "好球社 Good Rally",
    "深圳",
    "good-rally.svg",
    "#af512e",
    315,
    6,
    "下班后的网球聚会，周末的轻松双打。我们喜欢一边运动一边认识新朋友。",
    4,
  ],
  [
    "慢拍俱乐部",
    "北京",
    "slow.svg",
    "#594ab7",
    178,
    5,
    "从第一拍开始，陪伴初学者建立每周运动的习惯。",
    5,
  ],
  [
    "成都上旋网球社",
    "成都",
    "topspin.svg",
    "#197f7c",
    425,
    9,
    "为热爱竞技的本地球友提供分级对抗、主题训练和单打联赛。",
    6,
  ],
  [
    "晴屿防晒",
    "杭州",
    "sol.svg",
    "#de8d20",
    "美妆及个护",
    18,
    "专注户外运动防晒，支持网球社群在日常活动中体验轻薄防晒产品。",
    7,
  ],
  [
    "跃力补给",
    "上海",
    "leap.svg",
    "#15805e",
    "运动饮料及饮用水",
    24,
    "为运动人群提供日常补水和电解质饮品，关注运动场上的实际体验。",
    8,
  ],
  [
    "底线运动",
    "南京",
    "baseline.svg",
    "#bc5333",
    "运动服饰及鞋履",
    5,
    "设计轻便、耐用的运动配件，为网球运动者提供毛巾、护腕等装备。",
    9,
  ],
].map(([name, city, mark, color, scale, count, bio, img], id) => ({
  id,
  name,
  city,
  mark,
  color,
  scale,
  count,
  bio,
  img,
  kind: id < 6 ? "club" : "brand",
}));
const events = [
  [
    0,
    "西湖春日女子双打邀请赛",
    1,
    "杭州",
    "黄龙体育中心",
    "05-08",
    32,
    "04-24",
    [
      ["运动饮料", "64 瓶"],
      ["防晒用品", "32 支"],
      ["赛事奖品", "4 份"],
    ],
    "16 组女子双打搭档，分组循环后决出优胜组合。现场设补给区、试用台与赛后合影环节。",
    "补给区产品展示、5 张授权现场照片、1 篇小红书活动回顾",
  ],
  [
    1,
    "上海城市网球公开赛",
    1,
    "上海",
    "旗忠网球中心",
    "05-15",
    128,
    "04-30",
    [
      ["现金赞助", "¥5,000", 1],
      ["网球装备", "24 筒比赛用球"],
      ["运动饮料", "256 瓶"],
    ],
    "来自上海多个俱乐部的业余球员将分级参赛。赛场设有观众席和品牌体验区。",
    "赛事海报 Logo、现场展位、10 张活动照片",
  ],
  [
    2,
    "蔚蓝海岸 · 红土网球之旅",
    4,
    "尼斯",
    "海滨网球俱乐部",
    "05-22",
    24,
    "05-01",
    [
      ["运动服饰", "24 套"],
      ["防晒用品", "24 支"],
    ],
    "前往法国南部的海滨红土球场，体验当地教练的训练课程和双打交流。",
    "产品试用、1 篇旅行笔记、6 张产品使用照片",
  ],
  [
    3,
    "湾区落日网球派对",
    2,
    "深圳",
    "深圳湾体育中心",
    "05-29",
    48,
    "05-10",
    [
      ["运动饮料", "96 瓶"],
      ["摄影服务", "2 小时", 2],
    ],
    "周末傍晚以轮换搭档的方式轻松打球，赛后在场边享受音乐和冷饮。",
    "补给区展示、8 张现场照片、1 篇社群回顾",
  ],
  [
    4,
    "挥出第一拍 · 新手体验日",
    3,
    "北京",
    "国家网球中心",
    "06-05",
    18,
    "05-20",
    [
      ["网球装备", "18 支体验拍"],
      ["优惠权益", "18 张体验券", 3],
    ],
    "小班体验发球和底线对拉，教练带领新手完成第一轮回合。",
    "现场产品试用、10 份体验反馈",
  ],
  [
    5,
    "成都夏季单打挑战赛",
    1,
    "成都",
    "天府国际网球中心",
    "06-12",
    64,
    "05-25",
    [
      ["赛事奖品", "8 份"],
      ["现金赞助", "¥2,000", 1],
    ],
    "面向进阶球友的单打比赛，分组晋级，决赛安排专业摄影。",
    "场边广告位、8 张现场照片、社群推广",
  ],
  [
    0,
    "钱塘江畔周末球局",
    0,
    "杭州",
    "场地待定",
    "06",
    16,
    "05-26",
    [["运动饮料", "32 瓶"]],
    "周六早晨的轻松练球局，主理人带队轮换搭档。",
    "产品派发、3 张现场照片",
  ],
  [
    2,
    "墨尔本网球俱乐部交流赛",
    2,
    "墨尔本",
    "公园网球场",
    "07-10",
    36,
    "06-15",
    [
      ["摄影服务", "3 小时", 2],
      ["运动服饰", "36 件"],
    ],
    "和当地俱乐部的双打搭档进行友谊赛，在球场边分享旅行经历。",
    "活动回顾、社群推送、现场产品展示",
  ],
  [
    1,
    "城市球友早场训练营",
    0,
    "上海",
    "徐家汇体育公园",
    "04-10",
    20,
    "03-28",
    [["网球装备", "10 筒训练球"]],
    "基础体能、步伐和网前练习。",
    "社群推广、活动照片",
  ],
].map(
  ([org, title, t, city, venue, date, num, end, needs, desc, returns], i) => ({
    id: "e" + i,
    org,
    title,
    type: types[t],
    city,
    venue,
    date: "2027-" + date,
    num,
    end: "2027-" + end,
    needs,
    desc,
    returns,
    img: i === 1 ? "shanghai" : i < 6 ? i + 1 : i + 4,
    country: org === 2 ? (i === 2 ? "法国" : "澳大利亚") : "中国",
    closed: i === 8,
  }),
);
const plans = [
  [
    6,
    "夏日网球防晒体验计划",
    "杭州、上海、南京",
    20,
    30,
    12,
    "防晒霜",
    "30 支",
    "网球比赛、户外球局",
    "产品展示、5 张授权照片、1 篇小红书回顾、10 份真实反馈",
    "04-30",
    "希望球友在户外打球时试用防晒霜，分享实际使用感受。要求防晒品类独家。",
  ],
  [
    7,
    "球场能量补给计划",
    "全国",
    16,
    40,
    16,
    "电解质饮料",
    "64 瓶",
    "日常球局、网球比赛",
    "补给区展示、5 张活动照片、社群回顾",
    "05-20",
    "为训练和比赛提供冰爽饮品，欢迎在补给区开展试饮。",
  ],
  [
    8,
    "上场吧！网球装备支持计划",
    "全国",
    20,
    12,
    8,
    "运动毛巾和护腕",
    "32 套",
    "双打比赛、网球社交",
    "现场体验、5 张产品照片",
    "05-25",
    "面向网球社群提供夏日运动配件，征集真实的场上使用反馈。",
  ],
].map(
  (
    [org, title, city, num, max, used, item, amount, pref, returns, end, desc],
    i,
  ) => ({
    id: "p" + i,
    org,
    title,
    city,
    num,
    max,
    used,
    needs: [[item, amount]],
    pref,
    returns,
    end: "2027-" + end,
    desc,
    img: 7 + i,
    date: "2027-05-01",
    until: "2027-07-31",
    freight: "品牌承担",
  }),
);
const startup = { saved: [], created: [], records: [], single: false };
const storeKey = "rallylink-demo-v1";
let state = startup;
try {
  state = JSON.parse(localStorage.getItem(storeKey)) || startup;
} catch {}
function persist() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {
    notice("仅在本次打开期间保存");
  }
}
for (const obj of state.created) (obj.until ? plans : events).unshift(obj);
const all = () => [...events, ...plans];
const item = (id) => all().find((x) => x.id === id);
const fmt = (d, y = false) => {
  let [year, m, day] = d.split("-");
  return (y ? year + "年" : "") + +m + "月" + (day ? +day + "日" : "");
};
const when = (x) =>
  fmt(x.date) +
  (x.until
    ? " – " + fmt(x.until)
    : x.finish && x.finish !== x.date
      ? " – " + fmt(x.finish)
      : x.date.length === 7
        ? "（筹备中）"
        : "");
const status = (x) =>
  x.closed ? "已截止" : x.until && used(x) >= x.max ? "已满额" : "招募中";
const tags = (a) =>
  a.map((x) => '<span class="chip">' + esc(x) + "</span>").join("");
const meta = (i, s) => "<span>" + icon(i, 16) + esc(s) + "</span>";
const badge = (o) =>
  `<img class="club-logo" alt="" src="${window.images?.[o.mark] || "assets/" + o.mark}">`;
const orgline = (o) => `${badge(o)}<span>${o.name}</span>${verified}`;
const byline = (o) =>
  `<a class="org" href="#${o.kind}/${o.id}">${orgline(o)}</a>`;
let mode = "events",
  key = "",
  filter = {},
  tab = "all",
  timer;
const titles = {
  events: "活动广场",
  clubs: "社群广场",
  plans: "赞助机会",
  work: "我的合作",
};
const sections = Object.keys(titles);
const section = () =>
  ({
    deal: "work",
    event: "events",
    club: "clubs",
    plan: "plans",
    brand: "plans",
  })[mode] || mode;
function notice(s) {
  const t = $("#toast");
  t.textContent = s;
  t.className = "show";
  clearTimeout(timer);
  timer = setTimeout(() => (t.className = ""), 2400);
}
function header() {
  const links = (mobile) =>
    sections
      .map(
        (k, i) =>
          `<a href="#${k}" ${section() === k ? 'aria-current="page"' : ""}>${mobile ? icon(["calendar-days", "users-round", "gift", "handshake"][i], 21) : ""}${titles[k]}</a>`,
      )
      .join("");
  $("#header").innerHTML =
    `<div class="wrap top"><a class="logo" aria-label="RallyLink 首页" href="#events">${logo}</a><nav>${links(false)}</nav><div class="tools"><a class="shelf" aria-label="我的收藏" title="我的收藏" href="#saved" ${mode === "saved" ? 'aria-current="page"' : ""}>${icon("bookmark", 21)}</a><button class="primary" data-do="publish">${icon("plus", 19)}发布</button><button class="profile" aria-label="个人菜单" data-do="account">${pic("me")}${icon("chevron-down", 16)}</button></div></div>`;
  $("#dock").innerHTML = links(true);
}
function saveBtn(id) {
  let on = state.saved.includes(id);
  return `<button data-do="save" data-id="${id}" aria-label="${on ? "取消收藏" : "收藏"}" aria-pressed="${on}" class="save circle">${icon("bookmark", 18)}</button>`;
}
function progress(x) {
  return `<div class="spread progress-label"><span>已确认 ${used(x)} / ${x.max} 场</span><strong>剩余 ${x.max - used(x)} 场</strong></div><div class="progress"><div style="width:${(100 * used(x)) / x.max}%"></div></div>`;
}
function dateStamp(x) {
  const [, m, d] = x.date.split("-");
  if (x.closed || !d || (x.finish && x.finish !== x.date))
    return `<span class="type">${x.closed ? "已截止" : when(x)}</span>`;
  return `<time class="stamp" datetime="${x.date}"><span>${+m}月</span><b>${d}</b></time>`;
}
function card(x) {
  const o = orgs[x.org],
    plan = !!x.until,
    href = "#" + (plan ? "plan" : "event") + "/" + x.id;
  const place = meta("map-pin", x.city),
    size = meta(
      "users-round",
      plan ? (x.num ? x.num + " 人起" : "不限人数") : x.num + " 人",
    );
  const terms = plan
    ? `<div class="offer">每场提供 <b>${esc(x.needs.map((v) => v[1] + " " + v[0]).join("、"))}</b></div>${progress(x)}`
    : `<div class="tags"><em>寻求</em>${tags(x.needs.map((v) => v[0]))}</div>`;
  return `<article class="card ${plan ? "plan-card" : "event-card"}${x.closed ? " closed" : ""}">
  <div class="cover">${pic(x.img)}${plan ? `<span class="type">${status(x) === "招募中" ? forms[x.needs[0][2] || 0] : status(x)}</span>` : dateStamp(x)}${saveBtn(x.id)}</div>
  <div class="body"><h3><a href="${href}" class="stretch">${esc(x.title)}</a></h3>
  <div class="meta">${place}${size}${plan ? "" : meta(x.type === "网球比赛" ? "trophy" : x.type === "网球旅行" ? "globe" : "tag", x.type)}${x.closed ? meta("calendar-days", when(x)) : ""}</div>
  ${terms}
  <div class="foot">${byline(o)}<small>${x.closed ? "招募已结束" : fmt(x.end) + "截止"}</small></div></div></article>`;
}
function clubCard(o) {
  const n = events.filter((e) => e.org === o.id && !e.closed).length;
  return `<article class="card club" style="--club:${o.color}">
    ${badge(o)}
    <div class="club-name"><h3><a href="#club/${o.id}" class="stretch">${o.name} ${verified}</a></h3>
    <div class="meta">${meta("map-pin", o.city)}</div></div>
    <p>${o.bio}</p>
    <div class="foot"><div class="meta">${meta("users-round", o.scale + " 人")}${meta("handshake", completed(o) + " 次合作")}</div><span class="openings">${n ? n + " 场招募中" : "查看社群"}${icon("arrow-up-right", 15)}</span></div>
  </article>`;
}
const empty = (s, cta = "清除筛选", act = "reset") =>
  `<div class="empty">${icon("search-x", 34)}<h3>${s}</h3><button class="secondary" data-do="${act}">${cta}</button></div>`;
function filters() {
  const unique = (a) => [...new Set(a)];
  const isClub = mode === "clubs",
    isPlan = mode === "plans",
    rows = isClub ? orgs.slice(0, 6) : isPlan ? plans : events;
  const config = [
    [
      "city",
      "map-pin",
      "全部城市",
      unique([
        ...rows.flatMap((x) => x.city.split("、")),
        ...(isPlan
          ? events.filter((x) => x.country === "中国").map((x) => x.city)
          : []),
      ]),
    ],
    ...(isClub
      ? [
          [
            "size",
            "users-round",
            "社群规模",
            ["200 人以下", "200–399 人", "400 人以上"],
          ],
        ]
      : [
          [
            "month",
            "calendar-days",
            "活动时间",
            unique(
              rows.flatMap((x) =>
                x.until ? months(x) : [fmt(x.date.slice(0, 7), true)],
              ),
            ).sort((a, b) => a.localeCompare(b, "zh", { numeric: true })),
          ],
          ...(isPlan ? [] : [["type", "shapes", "活动类型", types]]),
          ["form", "gift", isPlan ? "赞助形式" : "赞助需求", forms],
        ]),
  ];
  const sorts = isClub
    ? ["综合排序", "人数最多", "合作最多"]
    : ["最新发布", "即将截止", isPlan ? "名额最多" : "人数最多"];
  const select = ([id, i, label, opts], sort = false) => {
    const value = filter[id] || label;
    const name = sort ? "排序方式" : label;
    return `<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(name)}" class="picker ${sort ? "sort" : ""} ${filter[id] ? "chosen" : ""}">${icon(i, 17)}<span>${esc(value)}</span>${icon("chevron-down", 15)}</button>
    <select hidden aria-label="${name}" data-filter="${id}">${[label, ...opts].map((x, j) => `<option value="${j ? esc(x) : ""}" ${x === filter[id] ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
  };
  return `<div class="filters"><div class="choices">${config.map((c) => select(c)).join("")}</div><button class="more ${filter.sort || filter.form ? "chosen" : ""}" data-do="more" aria-label="更多筛选和排序">${icon("sliders-horizontal", 17)}</button><div class="views">${select(["sort", "arrow-down-up", sorts[0], sorts.slice(1)], true)}<div class="view">${["layout-grid", "list"].map((i, j) => `<button aria-pressed="${!!j === state.single}" data-do="layout" data-id="${j}" aria-label="${j ? "列表" : "网格"}视图">${icon(i, 18)}</button>`).join("")}</div></div></div>`;
}
function months(x) {
  let d = new Date(x.date + "T12:00:00"),
    arr = [];
  d.setDate(1);
  while (d <= new Date(x.until + "T23:59:59") && arr.length < 120) {
    arr.push(d.getFullYear() + "年" + (d.getMonth() + 1) + "月");
    d.setMonth(d.getMonth() + 1);
  }
  return arr;
}
function listing() {
  closeMenu();
  let c = mode === "clubs",
    p = mode === "plans",
    f = filter;
  let rows = (c ? orgs.slice(0, 6) : p ? plans : events).filter(
    (x) =>
      (!f.city ||
        x.city.split("、").includes(f.city) ||
        (p && x.city === "全国" && f.city !== "墨尔本")) &&
      (!f.q ||
        [
          x.name,
          x.title,
          x.type,
          x.city,
          x.bio,
          x.desc,
          orgs[x.org]?.name,
          x.needs?.flat().join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(f.q.toLowerCase())) &&
      (!f.type || x.type === f.type) &&
      (!f.month ||
        (p
          ? months(x).includes(f.month)
          : fmt(x.date.slice(0, 7), true) === f.month)) &&
      (!f.form || x.needs.some((v) => forms[v[2] || 0] === f.form)) &&
      (!f.size ||
        (f.size === "200 人以下"
          ? x.scale < 200
          : f.size === "200–399 人"
            ? x.scale >= 200 && x.scale < 400
            : x.scale >= 400)),
  );
  rows.sort(
    (a, b) =>
      Number(!!a.closed) - Number(!!b.closed) ||
      (f.sort === "人数最多"
        ? (b.scale || b.num) - (a.scale || a.num)
        : f.sort === "合作最多"
          ? b.count - a.count
          : f.sort === "即将截止"
            ? a.end.localeCompare(b.end)
            : f.sort === "名额最多"
              ? b.max - used(b) - a.max + used(a)
              : 0),
  );
  const active = Object.entries(f).some(([k, v]) => v && k !== "sort");
  $("#results").innerHTML =
    filters() +
    (active && rows.length
      ? `<div class="summary" role="status">找到 ${rows.length} ${c ? "个社群" : p ? "份计划" : "场活动"} <button data-do="reset">清除筛选 ${icon("x", 15)}</button></div>`
      : "") +
    (rows.length
      ? `<div class="grid ${state.single ? "list" : ""}">${rows.map(c ? clubCard : card).join("")}</div>`
      : empty("没有符合条件的结果"));
}
function explore() {
  const active = events.filter((e) => !e.closed);
  const recruiting = plans.filter((x) => status(x) === "招募中");
  const clubs = orgs.filter((o) => o.kind === "club");
  const [title, sub, place] = {
    events: [
      "发现网球活动",
      `${active.length} 场活动正在寻找赞助`,
      "搜索活动、社群或城市",
    ],
    clubs: [
      "探索网球社群",
      `${clubs.length} 个社群 · ${new Set(clubs.map((c) => c.city)).size} 座城市`,
      "搜索社群或城市",
    ],
    plans: [
      "发现赞助机会",
      `${recruiting.length} 个计划 · 可赞助 ${recruiting.reduce((s, x) => s + x.max - used(x), 0)} 场`,
      "搜索品牌、产品或城市",
    ],
  }[mode];
  return `<section class="hero ${mode}" style="--photo:url('${asset(mode)}')">
    <div class="hero-art" aria-hidden="true"></div>
    <h1>${title}<i aria-hidden="true"></i></h1>
    <p>${sub}</p>
    <form id="search" role="search">${icon("search", 20)}<input name="q" type="search" placeholder="${place}" aria-label="${place}" value="${esc(filter.q)}"><button>搜索</button></form>
  </section><section id="results" aria-label="筛选和结果"></section>`;
}

const back = (to, title) =>
  `<a class="back" href="#${to}">${icon("arrow-left")}${title}</a>`;
const line = (name, val) =>
  `<div class="line"><span>${name}</span><b>${esc(val)}</b></div>`;
const orgBlock = (o) =>
  `<a class="orgblock" href="#${o.kind}/${o.id}">${badge(o)}<div><strong>${o.name} ${verified}</strong><small>${o.city} · 已完成 ${completed(o)} 次合作</small></div>${icon("chevron-right")}</a>`;
const record = (eid, pid) =>
  state.records.find(
    (r) => r.eid === eid && r.org === item(pid)?.org && !closedDeal(r),
  );
function resourceIcon(what, type) {
  if (type) return ["package", "ticket", "camera", "gift", "handshake"][type];
  if (what.includes("防晒")) return "sun";
  if (what.includes("奖品")) return "trophy";
  if (what.includes("饮料")) return "bottle";
  return "package";
}
const requestList = (x) =>
  x.needs
    .map(
      ([what, qty, t = 0]) =>
        `<div class="resource"><span class="tile">${icon(resourceIcon(what, t))}</span><div><strong>${esc(what)}</strong><small>${forms[t]}</small></div><b>${esc(qty)}</b></div>`,
    )
    .join("");
function detail(x) {
  let p = !!x.until,
    o = orgs[x.org],
    open = status(x) === "招募中",
    exists = !p && record(x.id, "p0");
  const cta = `<button class="primary wide" data-do="${exists ? "request" : p ? "apply" : "sponsor"}" data-id="${exists ? exists.id : x.id}" ${open || exists ? "" : "disabled"}>${exists ? (exists.status === "待回应" ? "查看赞助意向" : "查看合作记录") : !open ? status(x) : p ? "用活动申请" : "我想赞助"}${open ? icon("arrow-right") : ""}</button>`;
  return `<div class="spread trail">${back(section(), titles[section()])}<div class="tools">${saveBtn(x.id)}<button class="circle" data-do="share" aria-label="复制链接">${icon("link-2")}</button></div></div>
<div class="detail"><div class="story">
<div class="banner">${pic(x.img)}</div>
<div class="desc"><div class="meta"><span class="state ${open ? "" : "off"}">${status(x)}</span>${p ? "品牌赞助计划" : x.type + " · " + (x.date.length === 7 ? "筹备中" : "已确定")}</div>
<h1>${esc(x.title)}</h1><div class="meta">${meta("calendar-days", when(x))}${meta("map-pin", x.city + (p ? "" : " · " + x.venue))}${meta("users-round", p && !x.num ? "人数不限" : x.num + (p ? " 人起" : " 人"))}</div>
${orgBlock(o)}
</div></div>
<aside class="panel"><h2>${p ? "每场赞助内容" : "正在寻求的赞助"}</h2>${requestList(x)}
${p && x.freight ? line("运费", x.freight) : ""}
<h2>${p ? "品牌希望获得" : "可提供的权益"}</h2><div class="perks">${x.returns
    .split(/[、，\n]/)
    .filter(Boolean)
    .map((v) => "<div>" + icon("check", 16) + esc(v) + "</div>")
    .join("")}</div>
${p ? progress(x) : "<small>可以只赞助其中一项，也可以提供部分数量。</small>"}
<div class="sticky-cta"><div class="deadline">${icon("clock-3", 16)}${fmt(x.end, true)}截止</div>${cta}</div></aside><section class="notes"><h2>${p ? "计划介绍" : "活动介绍"}</h2><p>${esc(x.desc)}</p>
${p ? "<h2>申请条件</h2>" + line("活动地区", x.city) + line("时间范围", fmt(x.date, true) + " – " + fmt(x.until, true)) + line("最低人数", x.num ? x.num + " 人 / 场" : "不限") + line("品牌偏好", x.pref || "不限") + "<small>偏好仅供参考，符合地区、时间和人数要求的已核验社群可申请。</small>" : ""}
</section></div>`;
}
function profile(o) {
  const c = o.kind === "club",
    rows = (c ? events : plans).filter((x) => x.org === o.id);
  return `<div class="spread trail">${back(section(), titles[section()])}<button class="circle" data-do="share" aria-label="复制链接">${icon("link-2")}</button></div><div class="bio club-bio" style="--club:${o.color}"><div>${badge(o)}<h1>${o.name} ${verified}</h1><div class="meta">${meta("map-pin", o.city)}${meta(c ? "users-round" : "tag", c ? o.scale + " 人（自报）" : o.scale)}${meta("handshake", "平台已完成 " + completed(o) + " 次合作")}</div><p>${o.bio}</p></div></div>
<h2 class="section-title">${c ? "社群活动" : "正在招募的计划"}<span>${rows.filter((x) => c || !x.closed).length}</span></h2><div class="grid">${rows
    .filter((x) => c || !x.closed)
    .map(card)
    .join("")}</div>`;
}
const lastScroll = {};
history.scrollRestoration = "manual";
function render() {
  closeMenu();
  const prev = mode;
  if (sections.includes(prev)) lastScroll[prev] = window.scrollY;
  [mode, key] = location.hash.slice(1).split("/");
  if (!mode) mode = "events";
  if (
    section() !==
    ({
      deal: "work",
      club: "clubs",
      brand: "plans",
      plan: "plans",
      event: "events",
    }[prev] || prev)
  )
    filter = {};
  if ($("#modal").open) $("#modal").close();
  let page;
  const discover = ["events", "clubs", "plans"].includes(mode);
  if (discover) page = explore();
  else if (mode === "work") page = work();
  else if (mode === "deal" && state.records.some((r) => r.id === key))
    page = dealPage(state.records.find((r) => r.id === key));
  else if (mode === "saved")
    page =
      back("events", "活动广场") +
      '<h1>我的收藏</h1><div class="grid saved">' +
      state.saved.map(item).filter(Boolean).map(card).join("") +
      "</div>" +
      (!state.saved.length ? empty("还没有收藏", "发现活动", "events") : "");
  else if (["plan", "event"].includes(mode) && item(key))
    page = detail(item(key));
  else if (["club", "brand"].includes(mode) && orgs[key])
    page = profile(orgs[key]);
  else page = empty("这里没有内容", "返回活动广场", "events");
  header();
  $("#main").innerHTML =
    '<div class="wrap">' +
    page +
    "<footer>RallyLink · 网球赞助平台 <span>原型演示，数据均为示例</span></footer></div>";
  if (discover) listing();
  document.title =
    ($(".wrap h1")?.textContent || "网球赞助平台") + " · RallyLink";
  window.scrollTo(
    0,
    discover && ["event", "club", "plan", "brand"].includes(prev)
      ? lastScroll[mode] || 0
      : 0,
  );
}
const modal = $("#modal");
function dialog(title, html) {
  closeMenu();
  modal.innerHTML = `<div class="dhead"><h2 id="modal-title">${title}</h2><button class="circle" data-do="close" aria-label="关闭">${icon("x", 20)}</button></div><div class="dbody">${html}</div>`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
const option = (i, label, sub, cmd) =>
  `<button class="option" data-do="${cmd}"><span class="tile">${icon(i, 22)}</span><span><strong>${label}</strong><small>${sub}</small></span>${icon("chevron-right")}</button>`;
const identity = (o) =>
  `<div class="identity">${orgline(o)}<small>${o.kind === "club" ? "社群主理人" : "品牌方"}</small></div>`;
const field = (label, name, ph = "", type = "text", value = "", attr = "") =>
  `<label class="field">${label}<input name="${name}" required type="${type}" placeholder="${ph}" value="${esc(value)}" ${attr}></label>`;
const area = (label, name, ph) =>
  `<label class="field">${label}<textarea required name="${name}" rows="3" maxlength="400" placeholder="${ph}"></textarea></label>`;
const selectField = (label, text, select) =>
  `<div class="field">${esc(label)}<button class="field-pick" type="button" role="combobox" aria-label="${esc(label)}" aria-haspopup="listbox" aria-expanded="false"><span>${esc(text)}</span>${icon("chevron-down", 16)}</button>${select}</div>`;
const choice = (label, name, opts) =>
  selectField(
    label,
    opts[0],
    `<select hidden name="${name}">${opts.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join("")}</select>`,
  );
const submit = (label) =>
  `<p class="error" role="alert"></p><button class="primary wide">${label}${icon("arrow-right")}</button>`;
function eligible(e, p, current) {
  if (e.closed) return "活动已截止";
  if (
    p.city === "全国"
      ? e.country !== "中国"
      : !p.city.split("、").includes(e.city)
  )
    return "活动地区不符";
  if (
    e.date.length === 7
      ? e.date < p.date.slice(0, 7) || e.date > p.until.slice(0, 7)
      : e.date < p.date || e.date > p.until || e.finish > p.until
  )
    return "活动时间不符";
  if (e.num < p.num) return "至少需要 " + p.num + " 人";
  const existing = record(e.id, p.id);
  if (existing && existing !== current)
    return "该品牌与本场活动已有申请，可在我的合作中查看";
  return "";
}
function apply(p) {
  const mine = events.filter((x) => x.org === 0);
  dialog(
    "用活动申请",
    `<form id="apply" data-id="${p.id}"><strong>${esc(p.title)}</strong>${identity(orgs[0])}<h4>选择活动</h4>${mine
      .map((e) => {
        let reason = eligible(e, p);
        return `<label class="radio"><input type="radio" required name="eid" value="${e.id}" ${reason ? "disabled" : ""}>${pic(e.img)}<div><strong>${esc(e.title)}</strong><small>${when(e)} · ${esc(e.city)} · ${e.num} 人</small>${reason ? "<small>" + reason + "</small>" : ""}</div></label>`;
      })
      .join("")}
${mine.some((e) => !eligible(e, p)) ? area("可提供的合作权益", "message", "例如，提供 5 张授权照片和 1 篇小红书回顾") + submit("提交申请") : '<p>暂无其他符合条件的活动。</p><button class="secondary wide" type="button" data-do="work">查看我的合作</button>'}</form>`,
  );
}
function sponsor(e) {
  dialog(
    "我想赞助",
    `<form id="sponsor" data-id="${e.id}"><strong>${esc(e.title)}</strong>${identity(orgs[6])}<h4>活动需求 <small>可部分提供</small></h4><div class="supplies">${tags(e.needs.map((v) => v[0] + " " + v[1]))}</div>${field("提供的资源和数量", "offer", "例如，户外防晒霜 30 支")}${area("希望获得的回报及其他条件", "message", "例如，品牌包邮，希望获得 5 张授权活动照片")}${submit("提交赞助意向")}</form>`,
  );
}
function send(form) {
  let x = item(form.dataset.id),
    p = form.id === "apply",
    d = Object.fromEntries(new FormData(form)),
    eid = p ? d.eid : x.id;
  if (!d.message.trim() || (!p && !d.offer.trim()))
    return (form.querySelector(".error").textContent = "请填写具体的合作内容");
  if (
    status(x) !== "招募中" ||
    (p ? eligible(item(eid), x) : record(eid, "p0"))
  )
    return notice("请检查申请条件及已有记录");
  state.records.unshift({
    id: Date.now() + "",
    eid,
    pid: p ? x.id : null,
    org: p ? x.org : 6,
    message: d.message,
    offer: p ? x.needs.map((v) => v[0] + " " + v[1]).join("、") : d.offer,
    status: "待回应",
  });
  persist();
  render();
  dialog(
    p ? "申请已保存" : "赞助意向已保存",
    `<div class="success">${icon("circle-check", 48)}<h3>等待${p ? "品牌" : "主理人"}回应</h3><p>原型仅在本机记录，未向对方发送消息。</p><button class="primary wide" data-do="work">查看我的合作</button></div>`,
  );
}

const needFields = () =>
  `<div class="need">${choice("赞助形式", "kind", forms)}<div class="two">${field("赞助内容", "what", "如运动饮料")}${field("数量或金额", "qty", "如 64 瓶")}</div></div>`;
function create(plan) {
  const o = orgs[plan ? 6 : 0];
  dialog(
    plan ? "发布赞助计划" : "发布活动",
    `<form id="create" data-plan="${plan ? "1" : "0"}">${identity(o)}
${field(plan ? "计划名称" : "活动名称", "title", plan ? "如夏日球场补给计划" : "如周末网球双打赛", "text", "", 'maxlength="36"')}
<div class="thumbs">${(plan ? [7, 8, 9] : [1, 2, 3, 4, 5, 6]).map((n, i) => `<label><input aria-label="封面 ${i + 1}" type="radio" name="img" value="${n}" ${i ? "" : "checked"}>${pic(n)}</label>`).join("")}</div><small>选择一张示例封面</small>
${plan ? field("赞助地区", "city", "全国或用顿号分隔多个城市", "text", "全国") : `<div class="two">${choice("活动类型", "type", types)}${choice("筹备状态", "prep", ["已确定", "筹备中"])}</div><div class="two">${field("国家", "country", "", "text", "中国")}${field("举办城市", "city", "如杭州")}</div><div class="venue">${field("已落实的场地", "venue", "如黄龙体育中心")}</div>`}
<div id="dates">${dates(plan)}</div>
<div class="two">${field(plan ? "招募场次" : "预计参与人数", plan ? "max" : "num", "", "number", "", 'min="1" max="99999"')}${field("申请截止日", "end", "", "date")}</div>
${plan ? field("单场最低人数（选填）", "num", "不限", "number", "", 'min="1"').replace("required", "") : ""}
${area(plan ? "计划介绍" : "活动介绍", "desc", "简要说明活动或合作安排")}
<h4>${plan ? "每场可提供的资源" : "寻求的赞助"}</h4><div id="needs">${needFields()}</div><button class="link" type="button" data-do="add">${icon("plus", 16)}增加一项</button>
${plan ? choice("实物运费", "freight", ["品牌承担", "社群承担", "双方协商"]) : ""}
${area(plan ? "期望获得的权益" : "可提供的权益", "returns", "用顿号分隔，例如现场展示、5 张授权照片")}
<small>使用已核验且有发布历史的演示身份。内容只在本机预览。</small>${submit("发布到本机原型")}</form>`,
  );
}
const dates = (plan) =>
  '<div class="two">' +
  field(plan ? "活动最早日期" : "开始日期", "date", "", "date") +
  field(plan ? "活动最晚日期" : "结束日期", "finish", "", "date") +
  "</div>";
function publish(form) {
  const data = new FormData(form),
    d = Object.fromEntries(data),
    p = form.dataset.plan === "1";
  const error = (s) => (form.querySelector(".error").textContent = s);

  if (d.finish && d.finish < d.date) return error("结束日期不能早于开始日期");
  if (d.end.slice(0, d.date.length) > (p ? d.finish : d.date))
    return error("请将截止日设在活动举办前或计划期限内");
  if ([...data.values()].some((v) => v && v.trim() === ""))
    return error("请补充具体内容");
  const needs = data
    .getAll("what")
    .map((v, i) => [v, data.getAll("qty")[i], +data.getAll("kind")[i]]);
  const x = {
    id: (p ? "p" : "e") + Date.now(),
    org: p ? 6 : 0,
    title: d.title.trim(),
    img: +d.img,
    city: d.city.trim(),
    date: d.date,
    end: d.end,
    desc: d.desc,
    returns: d.returns,
    needs,
    num: +d.num,
  };
  if (p)
    Object.assign(x, {
      max: +d.max,
      used: 0,
      until: d.finish,
      freight: needs.some((v) => !v[2])
        ? ["品牌承担", "社群承担", "双方协商"][d.freight]
        : "",
    });
  else
    Object.assign(x, {
      type: types[d.type],
      venue: d.venue || "场地待定",
      finish: d.finish,
      country: d.country,
    });
  state.created.push(x);
  (p ? plans : events).unshift(x);
  persist();
  modal.close();
  filter = {};
  location.hash = (p ? "plan/" : "event/") + x.id;
  notice("已发布到本机原型");
}
function go(k) {
  modal.close();
  if (k === "work") tab = "all";
  if (mode === k) render();
  else location.hash = k;
}
function action(a, id, b) {
  const r = state.records.find((v) => v.id === id);
  switch (a) {
    case "close":
      modal.close();
      break;
    case "publish":
      dialog(
        "发布",
        option(
          "calendar-plus",
          "发布活动",
          "以西湖网球社的身份寻找赞助",
          "newEvent",
        ) +
          option(
            "megaphone",
            "发布赞助计划",
            "以晴屿防晒的身份招募活动",
            "newPlan",
          ),
      );
      break;
    case "account":
      dialog(
        "个人菜单",
        option(
          "bookmark",
          "我的收藏",
          state.saved.length + " 条收藏",
          "saved",
        ) +
          option(
            "handshake",
            "我的合作",
            "查看申请、合作单和交付材料",
            "work",
          ) +
          "<h4>我的演示身份</h4>" +
          orgBlock(orgs[0]) +
          orgBlock(orgs[6]) +
          "<small>原型无需登录，所有操作仅在本机演示。</small>",
      );
      break;
    case "plans":
    case "events":
    case "saved":
    case "work":
      go(a);
      break;
    case "newPlan":
    case "newEvent":
      create(a === "newPlan");
      break;
    case "add":
      $("#needs").insertAdjacentHTML(
        "beforeend",
        '<section><button type="button" data-do="remove" class="link">删除此项</button>' +
          needFields() +
          "</section>",
      );
      break;
    case "remove":
      b.closest("section").remove();
      break;
    case "layout":
      state.single = id === "1";
      persist();
      listing();
      break;
    case "save": {
      const removing = state.saved.includes(id);
      if (removing) state.saved = state.saved.filter((v) => v !== id);
      else state.saved.push(id);
      persist();
      if (mode === "saved") render();
      else b.outerHTML = saveBtn(id);
      notice(removing ? "已取消收藏" : "已保存到「我的收藏」");
      break;
    }
    case "share":
      navigator.clipboard
        ?.writeText(location.href)
        .then(() => notice("本机链接已复制"))
        .catch(() => dialog("本机链接", "<p>" + esc(location.href) + "</p>")) ||
        dialog("本机链接", "<p>" + esc(location.href) + "</p>");
      break;
    case "more": {
      const groups = [...document.querySelectorAll("#results select")].map(
        (el) => {
          const field = el.dataset.filter;
          if (field === "sort")
            return `<fieldset><legend>排序方式</legend>${[...el.options].map((opt) => `<label><input type="radio" name="sort" value="${esc(opt.value)}" ${opt.selected ? "checked" : ""}><span>${esc(opt.textContent)}</span></label>`).join("")}</fieldset>`;
          const name =
            field === "city"
              ? mode === "clubs"
                ? "社群城市"
                : mode === "plans"
                  ? "赞助地区"
                  : "活动城市"
              : el.getAttribute("aria-label");
          const select = el.cloneNode(true);
          select.removeAttribute("data-filter");
          select.name = field;
          select.setAttribute("aria-label", name);
          select.options[0].textContent = "不限";
          return selectField(
            name,
            select.selectedOptions[0].textContent,
            select.outerHTML,
          );
        },
      );
      dialog(
        "筛选与排序",
        `<form id="refine">${groups.join("")}<div class="refine-action"><button type="button" class="secondary" data-do="reset">清除筛选</button><button class="primary">查看结果 ${icon("arrow-right", 17)}</button></div></form>`,
      );
      break;
    }
    case "reset":
      filter = {};
      render();
      break;
    case "sponsor":
      sponsor(item(id));
      break;
    case "apply":
      apply(item(id));
      break;
    case "tab":
      tab = id;
      render();
      break;
    default:
      dealAction(a, r);
  }
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-do]");
  if (b) {
    ev.preventDefault();
    action(b.dataset.do, b.dataset.id, b);
  }
  if (ev.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      ev.clientX < r.left ||
      ev.clientX > r.right ||
      ev.clientY < r.top ||
      ev.clientY > r.bottom
    )
      modal.close();
  }
  if (ev.target.closest("dialog a")) modal.close();
});
// The hidden selects keep the existing filter and form values. Only the
// combobox buttons and one shared listbox participate in user interaction.
let menu = null;
const combo = 'button[role="combobox"]';
function closeMenu() {
  if (!menu) return;
  const { trigger, box } = menu;
  trigger.setAttribute("aria-expanded", "false");
  trigger.removeAttribute("aria-activedescendant");
  trigger.removeAttribute("aria-controls");
  box.remove();
  menu = null;
}
function positionMenu() {
  if (!menu) return;
  const { box, trigger } = menu;
  const rect = trigger.getBoundingClientRect();
  const inDialog = !!trigger.closest("dialog");
  const top = inDialog
    ? modal.querySelector(".dhead").getBoundingClientRect().bottom
    : 0;
  const bottom = inDialog
    ? modal.getBoundingClientRect().bottom
    : innerHeight - $("#dock").offsetHeight;
  if (!rect.width || rect.bottom <= top || rect.top >= bottom)
    return closeMenu();
  const margin = 10;
  const width = Math.min(
    innerWidth - 2 * margin,
    Math.max(rect.width, trigger.classList.contains("sort") ? 166 : 196),
  );
  const left = trigger.classList.contains("sort")
    ? rect.right - width
    : rect.left;
  box.style.left =
    Math.max(margin, Math.min(left, innerWidth - width - margin)) + "px";
  box.style.width = width + "px";
  const below = bottom - rect.bottom - 2 * margin,
    above = rect.top - top - 2 * margin;
  const up = below < Math.min(box.scrollHeight + 2, 332) && above > below;
  box.style.maxHeight = Math.max(48, Math.min(428, up ? above : below)) + "px";
  box.style.top =
    (up ? rect.top - box.offsetHeight - margin : rect.bottom + margin) + "px";
  box.classList.toggle("above", up);
}
function highlightOption(index, keyboard) {
  const { trigger, box } = menu;
  menu.index = Math.max(0, Math.min(index, box.children.length - 1));
  for (const entry of box.children) entry.classList.remove("pointed");
  const current = box.children[menu.index];
  if (keyboard) current.classList.add("pointed");
  trigger.setAttribute("aria-activedescendant", current.id);
  if (current.offsetTop < box.scrollTop) box.scrollTop = current.offsetTop - 6;
  if (
    current.offsetTop + current.offsetHeight >
    box.scrollTop + box.clientHeight
  )
    box.scrollTop =
      current.offsetTop + current.offsetHeight - box.clientHeight + 6;
}
function showMenu(trigger, keyboard = false) {
  closeMenu();
  const select = trigger.nextElementSibling;
  const box = document.createElement("div");
  box.className = "pick-list";
  box.id = "pick-list";
  box.setAttribute("role", "listbox");
  box.setAttribute("aria-label", trigger.getAttribute("aria-label"));
  const defaults = {
    month: "不限时间",
    type: "全部类型",
    size: "不限规模",
    form: "全部赞助形式",
  };
  box.innerHTML = Array.from(select.options, (opt, i) => {
    const first =
      i === 0 && select.dataset.filter && select.dataset.filter !== "sort";
    const label = (first && defaults[select.dataset.filter]) || opt.textContent;
    return `<div role="option" aria-selected="${opt.selected}" id="pick-${i}" data-index="${i}" class="${first ? "all-values" : ""}"><span>${esc(label)}</span>${opt.selected ? icon("check", 17) : ""}</div>`;
  }).join("");
  trigger.focus({ preventScroll: true });
  (trigger.closest("dialog") || document.body).append(box);
  menu = { trigger, select, box, index: select.selectedIndex };
  trigger.setAttribute("aria-expanded", "true");
  trigger.setAttribute("aria-controls", box.id);
  positionMenu();
  if (menu) highlightOption(select.selectedIndex, keyboard);
}
function commitOption(i) {
  const { select, trigger } = menu;
  closeMenu();
  trigger.focus({ preventScroll: true });
  if (i === select.selectedIndex) return;
  select.selectedIndex = i;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}
document.addEventListener("pointerdown", (ev) => {
  if (
    menu &&
    !menu.trigger.contains(ev.target) &&
    !menu.box.contains(ev.target)
  )
    closeMenu();
});
document.addEventListener("mousedown", (ev) => {
  if (menu?.box.contains(ev.target)) ev.preventDefault();
});
document.addEventListener("click", (ev) => {
  const trigger = ev.target.closest(combo);
  if (trigger) {
    if (menu?.trigger === trigger) closeMenu();
    else showMenu(trigger);
    return;
  }
  const option = ev.target.closest('.pick-list [role="option"]');
  if (option && menu?.box.contains(option))
    commitOption(Number(option.dataset.index));
});
document.addEventListener("focusin", (ev) => {
  if (menu && ev.target !== menu.trigger && !menu.box.contains(ev.target))
    closeMenu();
});
document.addEventListener("keydown", (ev) => {
  const trigger = ev.target.closest(combo);
  if (!trigger) return;
  if (ev.key === "Tab") {
    closeMenu();
    return;
  }
  if (ev.key === "Escape" && menu) {
    ev.preventDefault();
    closeMenu();
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(ev.key))
    return;
  ev.preventDefault();
  if (!menu) {
    showMenu(trigger, true);
    if (!["Home", "End"].includes(ev.key)) return;
  }
  if (!menu) return;
  if (ev.key === "Enter" || ev.key === " ") return commitOption(menu.index);
  highlightOption(
    ev.key === "Home"
      ? 0
      : ev.key === "End"
        ? menu.box.children.length - 1
        : menu.index + (ev.key === "ArrowDown" ? 1 : -1),
    true,
  );
});
modal.addEventListener("close", () => {
  if (!modal.open && menu?.trigger.closest("dialog")) closeMenu();
});
window.addEventListener("resize", positionMenu);
document.addEventListener(
  "scroll",
  (ev) => {
    if (menu && ev.target !== menu.box) positionMenu();
  },
  true,
);
document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.dataset.filter) {
    const control = el.dataset.filter;
    filter[control] = el.value;
    listing();
    $(
      '#results select[data-filter="' + control + '"]',
    ).previousElementSibling.focus({
      preventScroll: true,
    });
  }
  if (
    el.name === "date" &&
    el.form?.elements.finish &&
    !el.form.elements.finish.value &&
    el.form.dataset.plan === "0"
  )
    el.form.elements.finish.value = el.value;
  if (el.matches("select[hidden]") && !el.dataset.filter) {
    el.previousElementSibling.querySelector("span").textContent =
      el.selectedOptions[0].textContent;
  }
  if (el.name === "prep") {
    let prep = el.value === "1";
    $("#dates").innerHTML = prep
      ? field("预计举办月份", "date", "", "month")
      : dates(false);
    $(".venue").hidden = prep;
    $(".venue input").disabled = prep;
  }
});
document.addEventListener(
  "search",
  (ev) => {
    if (ev.target.name === "q" && !ev.target.value) {
      filter.q = "";
      listing();
    }
  },
  true,
);
document.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = ev.target;
  if (f.id === "search") {
    filter.q = f.elements.q.value.trim();
    listing();
    f.elements.q.blur();
  }
  if (f.id === "refine") {
    Object.assign(filter, Object.fromEntries(new FormData(f)));
    modal.close();
    listing();
  }
  if (["evidence", "agreement", "explain"].includes(f.id)) submitDealForm(f);
  if (f.id === "create") publish(f);
  if (["apply", "sponsor"].includes(f.id)) send(f);
});
window.addEventListener("hashchange", () => {
  previewSide = undefined;
  render();
});
if (!state.seeded) {
  state.seeded = true;
  state.records.push({
    id: "sample",
    incoming: true,
    status: "待回应",
    org: 7,
    eid: "e6",
    offer: "电解质饮料 32 瓶，品牌包邮",
    message: "补给区展示、3 张活动照片",
  });
  persist();
}
initDeals();
document.addEventListener("change", ({ target }) => {
  if (
    target.form?.id === "agreement" &&
    target.name === "date" &&
    target.value
  ) {
    const f = target.form.elements;
    if (!f.arrival.value) f.arrival.value = shiftDay(target.value, -2);
    if (!f.due.value) f.due.value = shiftDay(target.value, 3);
  }
  if (target.name === "photos") {
    const f = target.form;
    $("#preview").hidden = !!target.files.length;
    $("#photo-note").textContent = target.files.length
      ? "已选 " + target.files.length + " 张，提交后替换原照片"
      : "最多 9 张，选择新照片会替换原照片";
  }
});
render();
