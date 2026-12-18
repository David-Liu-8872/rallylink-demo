// One local record represents both participants in the offline demo.
// The role switch is for preview only. It never signs or submits on its own.
const roleTitle = { club: "主理人", brand: "品牌方" };
const otherSide = (side) => (side === "club" ? "brand" : "club");
const senderSide = (r) => (r.pid ? "club" : "brand");
const mySide = (r) => (r.incoming ? otherSide(senderSide(r)) : senderSide(r));
let previewSide;
const viewingSide = (r) => previewSide || mySide(r);
const counterpart = (r, side) =>
  orgs[side === "club" ? item(r.eid).org : r.org];
const closedDeal = (r) => ["已撤回", "已婉拒", "已取消"].includes(r.status);
const used = (plan) =>
  plan.used +
  state.records.filter((r) => r.pid === plan.id && r.agreed && !closedDeal(r))
    .length;
const completed = (o) =>
  o.count +
  state.records.filter(
    (r) =>
      r.status === "已完成" && (r.org === o.id || item(r.eid).org === o.id),
  ).length;
const dealStatus = (r) =>
  `<span class="reply" data-status="${esc(r.status)}">${esc(r.status)}</span>`;
const participants = (r) =>
  `<div class="partners">${byline(counterpart(r, "club"))}${icon("x", 13)}${byline(counterpart(r, "brand"))}</div>`;
const shiftDay = (date, n) => {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
function draftTerms(r) {
  const e = item(r.eid),
    p = item(r.pid);
  const date = e.date.length === 10 ? e.date : "";
  return {
    date,
    venue: e.venue === "场地待定" ? "" : e.venue,
    offer: r.offer,
    rights: r.message,
    arrival: date ? shiftDay(date, -2) : "",
    due: date ? shiftDay(e.finish || date, 3) : "",
    cost: p?.freight ? "运费" + p.freight + "，其他费用另议" : "",
    usage: "仅限品牌内部复盘，公开发布需另行授权",
  };
}
function sampleEvidence(r) {
  const e = item(r.eid);
  const qty =
    (r.terms.offer.match(/\d+\s*(?:份|支|套|瓶|箱|件|包)/) || [])[0] ||
    "按约收到";
  return {
    people: String(Math.max(1, e.num - 2)),
    received: qty,
    given: qty,
    link: r.id === "match" ? "https://example.com/recap" : "",
    sample: true,
    feedback: "签到时发放，球友反馈独立包装方便随身携带。",
    photos: r.id === "match" ? [1, 10, 4, 6, 2] : [e.img, 1, 10],
  };
}
function initDeals() {
  for (const r of state.records) if (r.status === "沟通中") r.status = "已对接";
  if (state.dealSamples) return;
  for (const [id, eid, pid, org, offer, message] of [
    [
      "match",
      "e0",
      "p1",
      7,
      "电解质饮料 64 瓶",
      "补给区展示、5 张活动照片、社群回顾",
    ],
    [
      "review",
      "e3",
      null,
      6,
      "运动防晒试用装 48 份",
      "签到区试用、3 张现场照片及球友反馈",
    ],
    ["follow", "e5", null, 6, "防晒礼盒 8 份", "颁奖区产品展示、3 张颁奖照片"],
  ]) {
    if (state.records.some((r) => r.eid === eid && r.org === org)) continue;
    const r = {
      id,
      eid,
      pid,
      org,
      offer,
      message,
      version: 1,
      status: pid ? "已对接" : "已确认",
    };
    r.terms = { ...draftTerms(r), cost: "品牌包邮，社群承担现场布置费用" };
    if (pid) r.signedBy = "brand";
    else r.agreed = true;
    if (id === "review") r.proof = sampleEvidence(r);
    state.records.push(r);
  }
  state.dealSamples = true;
  persist();
}
function nextStep(r, side = mySide(r)) {
  const mine = (label, info) => ({ label, info, todo: true });
  const wait = (info, label = "查看合作单") => ({ label, info, todo: false });
  if (closedDeal(r)) return wait(r.reason || r.status, "查看记录");
  if (r.status === "待回应")
    return senderSide(r) === side
      ? wait("等对方回应", "查看申请")
      : mine("查看申请", "等你回应申请");
  if (r.status === "已对接") {
    if (!r.signedBy) return mine("拟定合作单", "微信谈妥后，核对合作条件");
    return r.signedBy === side
      ? wait("等" + roleTitle[otherSide(side)] + "确认第 " + r.version + " 版")
      : mine("确认合作单", "对方已确认，等你核对");
  }
  if (r.status === "已完成") return wait("品牌已验收", "查看结案报告");
  if (r.proof && !r.revise)
    return side === "brand"
      ? mine("验收材料", "主理人已交付")
      : wait("等品牌验收", "查看材料");
  const due = fmt(r.terms.due) + "前交付";
  if (r.revise)
    return side === "club"
      ? mine("补充材料", "品牌请你补充材料")
      : wait("等主理人补充材料");
  return side === "club"
    ? mine("提交材料", due)
    : wait("等主理人交付 · " + fmt(r.terms.due) + " 截止");
}
const brandRecords = () =>
  state.records.filter((r) => mySide(r) === "brand" && r.org === 6);
function work() {
  const records = state.records,
    groups = {
      all: records,
      todo: records.filter((r) => nextStep(r).todo),
      club: records.filter((r) => mySide(r) === "club"),
      brand: brandRecords(),
    };
  const rows = groups[tab] || records;
  const scope = tab === "club" || tab === "brand" ? rows : records;
  const tabs = Object.entries({
    all: "全部",
    todo: "待我处理",
    club: "我是主理人",
    brand: "我是品牌方",
  })
    .map(
      ([id, name]) =>
        `<button class="${tab === id ? "active" : ""}" data-do="tab" data-id="${id}" aria-pressed="${tab === id}">${name} <span>${groups[id].length}</span></button>`,
    )
    .join("");
  const accepted = groups.brand.filter((r) => r.status === "已完成");
  const waiting = groups.brand.filter(
    (r) => r.status === "已确认" && !nextStep(r).todo,
  );
  return `<div class="page-title" style="--photo:url('${asset("sky")}')"><div><h1>我的合作</h1>
 <p>${scope.filter((r) => nextStep(r).todo).length} 项待处理 · ${scope.filter((r) => r.status === "已完成").length} 场已完成</p></div></div>
 <div class="tabs work-tabs">${tabs}</div>
 ${tab === "brand" ? `<div class="summary-bar">${byline(orgs[6])}<span>待交付 ${waiting.length}　待验收 ${groups.brand.filter((r) => r.status === "已确认" && nextStep(r).todo).length}　已完成 ${accepted.length}</span><button class="secondary" data-do="export-brand">${icon("clipboard-list", 16)}导出合作汇总</button></div>` : ""}
 <div class="records">${
   rows
     .map((r) => {
       const e = item(r.eid),
         step = nextStep(r);
       return `<article class="panel entry">
 ${pic(e.img)}
 <div class="entry-content"><div class="flow">${dealStatus(r)}${esc(step.info)}</div>
 <h3><a href="#deal/${r.id}">${esc(e.title)}</a></h3>${participants(r)}</div>
 <div class="terms"><small>${r.incoming ? "收到" : "发出"}的申请 · ${r.terms ? fmt(r.terms.date) : when(e)}</small><b>${esc(r.terms?.offer || r.offer)}</b></div>
 <button class="${step.todo ? "primary" : "secondary"}" data-do="request" data-id="${r.id}">${step.label}${icon("arrow-right", 16)}</button></article>`;
     })
     .join("") ||
   empty(
     tab === "todo" ? "目前没有待办" : "暂无合作记录",
     "去看赞助机会",
     "plans",
   )
 }</div>`;
}

function termLines(r) {
  const t = r.terms;
  if (!t) return line("赞助方案", r.offer) + line("合作权益", r.message);
  return (
    line("赞助内容", t.offer) +
    line("社群交付", t.rights) +
    line("活动安排", fmt(t.date, true) + " · " + t.venue) +
    line("到位日期", fmt(t.arrival, true)) +
    line("费用承担", t.cost) +
    line("交付截止", fmt(t.due, true)) +
    line("素材授权", t.usage)
  );
}
function proofBlock(r) {
  const p = r.proof;
  return `<div class="proof"><div class="spread"><h2>活动实绩</h2><small>${p.sample ? "示例材料 · " : ""}${r.status === "已完成" ? "已验收" : r.revise ? "待补充" : "待验收"}</small></div>
 <div class="stats">${[
   ["实际到场", p.people + " 人"],
   ["实际收到", p.received],
   ["实际发放", p.given],
 ]
   .map(([k, v]) => `<div><small>${k}</small><strong>${esc(v)}</strong></div>`)
   .join("")}</div>
 <div class="shots">${p.photos.map((img, i) => `<a href="${typeof img === "number" ? asset(img) : esc(img)}" download="现场照片-${i + 1}.${typeof img === "number" ? "webp" : "jpg"}" title="保存照片"><img src="${typeof img === "number" ? asset(img) : esc(img)}" alt="现场照片 ${i + 1}"></a>`).join("")}</div>
 ${p.link ? `<div class="line"><span>回顾链接</span><a class="link" rel="noopener noreferrer" target="_blank" href="${esc(p.link)}">${esc(p.link)}</a></div>` : ""}${p.feedback ? line("现场反馈", p.feedback) : ""}
 <small class="scope">${icon("shield-check", 16)}${esc(r.terms.usage)}</small></div>`;
}
function dealActions(r, side) {
  const button = (cmd, label, cls = "primary wide") =>
    `<button class="${cls}" data-do="${cmd}" data-id="${r.id}">${label}</button>`;
  const sub = (cmd, label) => button(cmd, label, "secondary wide");
  const info = (title, text) => `<h2>${title}</h2><p>${esc(text)}</p>`;
  if (closedDeal(r)) return info(r.status, r.reason || "本次申请已结束");
  if (r.status === "待回应")
    return (
      info(
        senderSide(r) === side ? "等待对方回应" : "是否同意对接？",
        "双方同意后才显示微信号。对接后可在微信谈细节，暂不占用赞助名额。",
      ) +
      (senderSide(r) === side
        ? sub("withdraw", "撤回申请")
        : button("accept", "同意对接") + sub("decline", "婉拒"))
    );
  const club = side === "club";
  if (r.status === "已完成")
    return (
      info(
        "品牌已验收",
        club
          ? "本次合作已计入社群主页。主页只展示累计次数，照片和反馈仅双方可见。"
          : "结案报告已汇总约定、实绩与授权范围，可保存给团队复盘。",
      ) +
      (club ? button("copy-track", "复制社群合作履历") : "") +
      button(
        "print-report",
        icon("clipboard-list") + "打印 / 存为 PDF",
        club ? "secondary wide" : "primary wide",
      ) +
      `<a class="secondary wide" href="#${club ? "club/" + item(r.eid).org : r.org === 6 ? "work" : "brand/" + r.org}" ${club || r.org !== 6 ? "" : 'data-do="brand-summary"'}>${club ? "查看社群主页" : r.org === 6 ? "查看品牌汇总" : "查看品牌主页"}${icon("arrow-right", 16)}</a>`
    );
  let body = "";
  if (r.status === "已对接") {
    const quota = r.pid
      ? r.agreed
        ? "原名额保留，双方确认后更新约定。"
        : "双方确认同一版后，锁定 1 场计划名额。"
      : "双方确认后，交付要求和截止日会记在这里。";
    if (!r.signedBy)
      body =
        info("微信谈妥了吗？", "赞助和回报已预填，核对后请对方确认。" + quota) +
        button("edit-terms", "拟定合作单");
    else
      body =
        info(nextStep(r, side).info, quota) +
        (r.signedBy !== side
          ? button("sign", "确认第 " + r.version + " 版合作单")
          : "") +
        sub("edit-terms", "修改约定");
  } else if (r.proof && !r.revise) {
    body = club
      ? info(
          "等待品牌验收",
          "验收后自动生成结案报告，社群主页的已完成合作次数会增加 1 次。",
        )
      : info(
          "核对交付材料",
          "对照约定检查数量、照片和反馈。验收后会生成结案报告，计入双方合作次数。",
        ) +
        button("approve", "验收并生成报告") +
        sub("revise", "请主理人补充");
  } else {
    body =
      info(
        r.revise
          ? "需要补充材料"
          : club
            ? "活动结束后提交材料"
            : "等待主理人交付",
        r.revise ||
          fmt(r.terms.due, true) +
            "前提交。" +
            (club
              ? "品牌验收后，社群主页会增加 1 次已完成合作。"
              : "可复制交付清单，微信提醒对方。"),
      ) +
      (club ? button("evidence", r.revise ? "补充材料" : "提交交付材料") : "") +
      (!r.proof ? sub("edit-terms", "变更约定") : "");
  }
  const who = counterpart(r, otherSide(side));
  return (
    body +
    sub(
      "summary",
      icon("clipboard-list", 16) +
        (r.status === "已对接" ? "复制合作摘要" : "复制交付清单"),
    ) +
    `<div class="contact">${byline(who)}<small>演示微信号　RL_demo_${who.id + 1}</small></div>` +
    (r.status === "已对接" && !r.agreed
      ? button("cancel-deal", "结束对接", "link end-deal")
      : "")
  );
}
function dealPage(r) {
  const e = item(r.eid),
    p = item(r.pid),
    side = viewingSide(r),
    done = r.status === "已完成";
  return `<div class="deal"><div class="spread trail">${back("work", "我的合作")}
 <button class="switch-side" data-do="switch-side" data-id="${r.id}">${icon("rotate-ccw", 15)}演示切换至${roleTitle[otherSide(side)]}</button></div>
 <div class="deal-head">${pic(e.img)}<div>
 <div class="flow">${dealStatus(r)}<span>${done ? "结案报告" : r.terms ? "合作单 · 第 " + r.version + " 版" : "合作申请"}</span></div>
 <h1>${esc(e.title)}</h1>${participants(r)}</div></div>
 <div class="deal-grid"><div class="panel agreement">
 ${r.proof ? proofBlock(r) : ""}
 <div class="spread"><h2>${r.terms ? "合作约定" : "申请内容"}</h2>${r.terms ? `<small>${r.signedBy ? roleTitle[r.signedBy] + "已确认" : "双方已确认"}</small>` : ""}</div>
 ${termLines(r)}
 ${r.previous ? `<details class="earlier"><summary>查看原约定 · 第 ${r.previous.version} 版</summary>${termLines(r.previous)}</details>` : ""}
 ${p ? `<a class="plan-ref" href="#plan/${p.id}">${icon("gift", 16)}${esc(p.title)}${icon("chevron-right", 14)}</a>` : ""}
 </div>
 <div class="panel deal-next"><div class="as-role">${badge(counterpart(r, side))}${esc(counterpart(r, side).name)} · ${roleTitle[side]}</div>
 ${dealActions(r, side)}</div></div></div>`;
}
function editTerms(r) {
  const t = r.terms || draftTerms(r),
    e = item(r.eid),
    p = item(r.pid);
  dialog(
    r.terms ? "修改合作约定" : "拟定合作单",
    `<form id="agreement" data-id="${r.id}">
 <strong>${esc(e.title)}</strong>
 ${p ? line("计划要求", p.returns) : ""}
 ${field("赞助内容和数量", "offer", "", "text", t.offer, 'maxlength="200"')}
 <label class="field">社群交付内容<textarea name="rights" required rows="2" maxlength="500">${esc(t.rights)}</textarea></label>
 <div class="two">${field("活动日期", "date", "", "date", t.date)}${field("活动场地", "venue", "请确定具体场地", "text", t.venue)}</div>
 <div class="two">${field("赞助到位日期", "arrival", "", "date", t.arrival)}${field("交付截止日", "due", "", "date", t.due)}</div>
 ${field("费用承担", "cost", "如品牌包邮，无其他费用", "text", t.cost)}
 ${field("素材授权范围", "usage", "", "text", t.usage)}
 <small>你将确认第 ${(r.version || 0) + 1} 版，等对方确认后生效。改期或调整数量需重新确认。</small>
 ${submit("确认此版，交对方核对")}</form>`,
  );
}
function evidenceForm(r) {
  const p = r.proof || {};
  dialog(
    r.revise ? "补充交付材料" : "提交交付材料",
    `<form id="evidence" data-id="${r.id}">
 <strong>${esc(item(r.eid).title)}</strong>
 ${line("约定交付", r.terms.rights)}${r.revise ? line("需要补充", r.revise) : ""}
 <button class="link fill-demo" type="button" data-do="fill-demo" data-id="${r.id}">${icon("sparkles", 16)}填入演示数据和照片</button>
 ${field("实际到场人数", "people", "人", "number", p.people, 'min="0" max="999999"')}
 <div class="two">${field("实际收到", "received", "如 64 瓶", "text", p.received)}${field("实际发放", "given", "如 60 瓶", "text", p.given)}</div>
 <label class="field">现场照片或回顾链接，至少一项<span class="photo-select">${icon("camera", 18)}选择现场照片<input aria-label="选择现场照片" name="photos" type="file" multiple accept="image/jpeg,image/png,image/webp"></span></label>
 <small id="photo-note">最多 9 张，选择新照片会替换原照片</small>
 <div class="shots" id="preview"></div>
 <label class="field">回顾或材料链接<input type="url" name="link" value="${esc(p.link)}" placeholder="https://"></label>
 <label class="field">现场反馈（选填）<textarea rows="2" name="feedback" maxlength="500" placeholder="球友的实际使用感受">${esc(p.feedback)}</textarea></label>
 <small>请按约定提交有权提供的材料。授权范围为${esc(r.terms.usage)}。</small>
 ${submit("提交品牌验收")}</form>`,
  );
  previewPhotos($("#evidence"), p);
}
function previewPhotos(form, proof) {
  $("#preview").hidden = false;
  $("#photo-note").textContent = "最多 9 张，选择新照片会替换原照片";
  form.demoPhotos = proof.sample;
  form.savedPhotos = proof.photos || [];
  form.elements.photos.value = "";
  $("#preview").innerHTML = form.savedPhotos
    .map(
      (img) =>
        `<img alt="材料预览" src="${typeof img === "number" ? asset(img) : esc(img)}">`,
    )
    .join("");
}
function saveDeal(message) {
  persist();
  render();
  notice(message);
}
function canConfirm(r, terms) {
  const p = item(r.pid),
    e = item(r.eid);
  if (!terms.date || !terms.venue) return "请补全活动时间和场地";
  if (terms.arrival > terms.date || terms.due < terms.date)
    return "赞助需在活动当日或之前到位，交付截止日不能早于活动";
  const duration =
    e.finish && e.finish > e.date
      ? (Date.parse(e.finish) - Date.parse(e.date)) / 86400000
      : 0;
  const finish = shiftDay(terms.date, duration);
  if (terms.due < finish) return "交付日期不能早于活动结束日期";
  if (!p) return "";
  if (!r.agreed && used(p) >= p.max) return "计划已满额，暂时无法确认";
  return eligible({ ...e, date: terms.date, finish }, p, r);
}
async function readPhoto(file) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 12 * 1024 * 1024
  )
    throw Error("请选择 12 MB 内的 JPG、PNG 或 WebP 照片");
  const img = new Image();
  img.src = URL.createObjectURL(file);
  try {
    await img.decode();
    const canvas = document.createElement("canvas"),
      factor = Math.min(1, 960 / Math.max(img.width, img.height));
    canvas.width = Math.max(1, Math.round(img.width * factor));
    canvas.height = Math.max(1, Math.round(img.height * factor));
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.78);
  } finally {
    URL.revokeObjectURL(img.src);
  }
}
async function submitDealForm(form) {
  const r = state.records.find((v) => v.id === form.dataset.id),
    side = viewingSide(r);
  const err = (msg) => (form.querySelector(".error").textContent = msg);
  const { photos, ...data } = Object.fromEntries(new FormData(form));
  for (const k in data) data[k] = data[k].trim();
  if (form.id === "explain") {
    if (!data.reason) return err("请填写原因");
    if (form.dataset.cmd === "revise") {
      if (side !== "brand" || !r.proof || r.status !== "已确认") return;
      r.revise = data.reason;
      return saveDeal("已记录补充要求");
    }
    if (r.agreed) return;
    r.reason = data.reason;
    r.status =
      form.dataset.cmd === "withdraw"
        ? "已撤回"
        : form.dataset.cmd === "decline"
          ? "已婉拒"
          : "已取消";
    return saveDeal(r.status);
  }
  if (form.id === "agreement") {
    if (r.proof || !["已对接", "已确认"].includes(r.status)) return;
    if (Object.values(data).some((v) => !v)) return err("请补全合作条件");
    const issue = canConfirm(r, data);
    if (issue) return err(issue);
    if (r.terms && Object.keys(data).every((k) => data[k] === r.terms[k]))
      return err("内容没有变化，可关闭窗口查看原合作单");
    if (r.status === "已确认")
      r.previous = { version: r.version, terms: r.terms };
    r.terms = data;
    r.version = (r.version || 0) + 1;
    r.signedBy = side;
    r.status = "已对接";
    return saveDeal("已确认此版，等待对方核对");
  }
  if (side !== "club" || r.status !== "已确认" || (r.proof && !r.revise))
    return;
  if (!data.received || !data.given)
    return err("请补充收发情况，不适用可填「无」");
  if (data.link && !/^https?:\/\//i.test(data.link))
    return err("请填写 http 或 https 链接");
  const files = Array.from(form.elements.photos.files);
  if (files.length > 9) return err("最多选择 9 张照片");
  if (!files.length && !form.savedPhotos.length && !data.link)
    return err("请上传现场照片或填写回顾链接");
  const button = form.querySelector(".primary");
  button.disabled = true;
  try {
    data.photos = files.length ? [] : form.savedPhotos;
    for (const file of files) data.photos.push(await readPhoto(file));
    if (!form.isConnected || !modal.open) return;
    data.sample = !files.length && form.demoPhotos;
    const previous = r.proof;
    r.proof = data;
    if (JSON.stringify(state).length > 4600000) {
      r.proof = previous;
      return err("本机存储空间有限，请减少照片或使用材料链接");
    }
    delete r.revise;
    saveDeal("材料已保存，等待品牌验收");
  } catch (ex) {
    err(
      ex.message.startsWith("请选择")
        ? ex.message
        : "照片读取失败，请更换图片或使用链接",
    );
  } finally {
    button.disabled = false;
  }
}
async function copyDeal(r) {
  const t = r.terms;
  const text = [
    item(r.eid).title,
    orgs[item(r.eid).org].name + " × " + orgs[r.org].name,
    t
      ? "第 " +
        r.version +
        " 版 · " +
        (r.signedBy
          ? "等" + roleTitle[otherSide(r.signedBy)] + "确认"
          : "双方已确认")
      : "微信协商草案",
    "赞助 " + (t?.offer || r.offer),
    "交付 " + (t?.rights || r.message),
    ...(t
      ? [
          "活动 " + t.date + " " + t.venue,
          "到位 " + t.arrival + " · " + t.cost,
          "交付截止 " + t.due,
          "素材用途 " + t.usage,
        ]
      : []),
    r.revise ? "请补充 " + r.revise : "",
    "请在 RallyLink「我的合作」查看本场记录。",
  ].join("\n");
  return copyText(text);
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    notice("已复制，可粘贴到微信");
  } catch {
    dialog(
      "长按复制到微信",
      `<textarea class="copy-text" rows="12" readonly>${esc(text)}</textarea>`,
    );
  }
}
function exportBrand() {
  const table = [
    [
      "活动",
      "社群",
      "状态",
      "数据来源",
      "进度",
      "日期",
      "赞助",
      "到位日期",
      "应交内容",
      "交付截止",
      "实际到场人数",
      "实际收到",
      "实际发放",
      "照片数",
      "回顾链接",
      "反馈",
      "素材授权",
      "补充要求",
      "结束原因",
    ],
  ];
  for (const r of brandRecords()) {
    const e = item(r.eid),
      t = r.terms,
      p = r.status === "已完成" ? r.proof : null;
    table.push([
      e.title,
      orgs[e.org].name,
      r.status,
      p?.sample ? "演示材料" : "本机原型",
      nextStep(r).info,
      t?.date || e.date,
      t?.offer || r.offer,
      t?.arrival,
      t?.rights || r.message,
      t?.due,
      p?.people,
      p?.received,
      p?.given,
      p?.photos.length,
      p?.link,
      p?.feedback,
      t?.usage,
      r.revise,
      r.reason,
    ]);
  }
  const quote = (v) =>
    '"' +
    String(v ?? "")
      .replace(/^([\s]*[=+@-])/, "'$1")
      .replaceAll('"', '""') +
    '"';
  const csv = table.map((row) => row.map(quote).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = orgs[6].name + "-合作汇总.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
function dealAction(cmd, r) {
  if (cmd === "export-brand") return exportBrand();
  if (cmd === "brand-summary") {
    tab = "brand";
    location.hash = "work";
    return;
  }
  if (!r) return;
  const side = viewingSide(r);
  switch (cmd) {
    case "request":
      location.hash = "deal/" + r.id;
      break;
    case "switch-side":
      previewSide = otherSide(side);
      render();
      break;
    case "accept":
      if (r.status !== "待回应" || senderSide(r) === side) return;
      r.status = "已对接";
      saveDeal("已对接，可交换微信");
      break;
    case "withdraw":
    case "decline":
    case "cancel-deal":
    case "revise": {
      const title = {
        withdraw: "撤回申请",
        decline: "婉拒申请",
        "cancel-deal": "结束对接",
        revise: "请主理人补充",
      }[cmd];
      dialog(
        title,
        `<form id="explain" data-id="${r.id}" data-cmd="${cmd}">${area(cmd === "revise" ? "需要补充的材料" : "原因", "reason", cmd === "revise" ? "如还缺一张补给区照片" : "如档期不合适")}${submit("确认" + title)}</form>`,
      );
      break;
    }
    case "edit-terms":
      editTerms(r);
      break;
    case "sign": {
      if (r.status !== "已对接" || r.signedBy !== otherSide(side)) return;
      const issue = canConfirm(r, r.terms);
      if (issue) return notice(issue);
      r.status = "已确认";
      r.agreed = true;
      delete r.signedBy;
      delete r.previous;
      saveDeal("双方已确认合作");
      break;
    }
    case "evidence":
      evidenceForm(r);
      break;
    case "fill-demo": {
      const form = $("#evidence"),
        data = sampleEvidence(r);
      for (const k of ["people", "received", "given", "feedback", "link"])
        form.elements[k].value = data[k];
      previewPhotos(form, data);
      break;
    }
    case "approve":
      if (side !== "brand" || r.status !== "已确认" || !r.proof || r.revise)
        return;
      r.status = "已完成";
      saveDeal("已生成结案报告，双方合作次数已更新");
      break;
    case "copy-track": {
      const o = counterpart(r, "club");
      copyText(
        o.name +
          " · " +
          o.city +
          "\n我们已在 RallyLink 完成 " +
          completed(o) +
          " 次品牌合作，均由品牌验收。欢迎了解我们的近期活动和赞助需求。\n（原型演示数据）",
      );
      break;
    }
    case "print-report":
      window.print();
      break;
    case "summary":
      copyDeal(r);
      break;
  }
}
