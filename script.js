const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const translations = {
  en: {
    navProfiles:"Profiles",navSchedule:"Schedule",navSeries:"Series",navFanmeetings:"Fan Meetings",navFancon:"Fancon",navMusic:"Music",
    heroEyebrow:"A LITTLE UNIVERSE FULL OF LOVE",heroSubtitle:"A fan-made space for Namtan Tipnaree, Film Rachanun & their beloved mascot, Lunar.",explore:"EXPLORE THE UNIVERSE",
    intro:"One universe, three lovely stars, countless memories.",section01:"01 / GET TO KNOW THEM",profilesTitle:"Meet the Universe",profilesHint:"Choose a profile to discover more.",viewProfile:"VIEW PROFILE ↗",profilePrompt:"Select one of the three cards above to open a profile.",
    section02:"02 / SAVE THE DATE",scheduleTitle:"Schedule",scheduleHint:"Event times are shown in the local time zone stated in each listing.",
    section03:"03 / ON SCREEN",seriesTitle:"Series & Projects",seriesHint:"Explore their shared and individual screen work.",
    section04:"04 / MEMORIES AROUND THE WORLD",fanmeetingsTitle:"Fan Meeting Archive",fanmeetingsHint:"Select an event title to open its original announcement.",archiveNote:"moments and counting — newest events first.",
    section05:"05 / THE SHOW",fanconTitle:"Glamorous Fancon",section06:"06 / PRESS PLAY",musicTitle:"Official Music Videos",musicHint:"Watch the official music videos below.",
    footerNote:"A fan-made, non-commercial website. All images, videos and trademarks belong to their respective owners.",backTop:"BACK TO TOP ↑",
    localTime:"Local time",viewTrailer:"WATCH OFFICIAL VIDEO ↗",notClickable:"Details coming soon",noEvents:"No events listed for this month.",selectDay:"Select a date with a marker to view its events."
  },
  zh: {
    navProfiles:"个人资料",navSchedule:"行程表",navSeries:"剧集作品",navFanmeetings:"粉丝见面会",navFancon:"演唱会",navMusic:"歌曲 MV",
    heroEyebrow:"一个充满爱的可爱宇宙",heroSubtitle:"一个属于 Namtan Tipnaree、Film Rachanun，以及她们可爱吉祥物 Lunar 的粉丝空间。",explore:"探索这个宇宙",
    intro:"一个宇宙，三颗可爱的星星，无数珍贵回忆。",section01:"01 / 认识她们",profilesTitle:"认识宇宙成员",profilesHint:"点击人物卡片，了解更多资料。",viewProfile:"查看个人资料 ↗",profilePrompt:"点击上方三张卡片中的任意一张，查看人物资料。",
    section02:"02 / 记下重要日子",scheduleTitle:"行程表",scheduleHint:"活动时间以每项行程注明的当地时区为准。",
    section03:"03 / 荧幕作品",seriesTitle:"剧集与作品",seriesHint:"一起看看她们共同及个人参与的作品。",
    section04:"04 / 世界各地的回忆",fanmeetingsTitle:"粉丝见面会记录",fanmeetingsHint:"点击活动标题，打开原始公布链接。",archiveNote:"场珍贵回忆，最新活动排列在最前面。",
    section05:"05 / 舞台时刻",fanconTitle:"Glamorous Fancon",section06:"06 / 按下播放键",musicTitle:"官方音乐 MV",musicHint:"在下方观看官方音乐影片。",
    footerNote:"本网站为非商业性质的粉丝自制网站。所有图片、影片及商标版权均归其各自所有者。",backTop:"返回顶部 ↑",
    localTime:"当地时间",viewTrailer:"观看官方影片 ↗",notClickable:"详情即将开放",noEvents:"这个月份暂时没有收录行程。",selectDay:"点击有标记的日期，查看当天行程。"
  }
};

let lang = "en";

function t(key) {
  return translations[lang][key] || key;
}

function applyLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  $("#languageToggle").textContent = lang === "en" ? "中文" : "EN";

  renderProfileDetail(currentProfile);
  renderSeries();
  renderFanmeetings();
  renderCalendar();
}

$("#languageToggle").addEventListener("click", () => {
  lang = lang === "en" ? "zh" : "en";
  applyLanguage();
});

$("#menuToggle").addEventListener("click", () => {
  $("#mainNav").classList.toggle("open");
});

$$(".main-nav a").forEach(a => {
  a.addEventListener("click", () => {
    $("#mainNav").classList.remove("open");
  });
});

/* =========================
   PROFILES
========================= */

const profiles = {
  namtan: {
    name: "Namtan Tipnaree Weerawatnodom",
    image: "images/namtan.jpg",

    zh: "Namtan Tipnaree Weerawatnodom 是一位泰国女演员及主持人，出生于1996年7月1日，目前隶属于 GMMTV。她以漂亮的外形、幽默开朗的性格和出色的演技受到观众喜爱。凭借《Who Are You》和《Pluto》等作品，她获得了越来越多的关注。她与 Film Rachanun 组成的 NamtanFilm 也是深受粉丝喜爱的荧幕搭档。",

    en: "Namtan Tipnaree Weerawatnodom is a Thai actress and television host born on July 1, 1996. She is currently under GMMTV. Known for her beauty, cheerful personality, sense of humor, and acting talent, she has gained recognition through dramas such as Who Are You and Pluto. Her on-screen partnership with Film Rachanun, known as NamtanFilm, has also become a fan favorite.",

    zhFacts: [
      "全名：Tipnaree Weerawatnodom",
      "泰文名：ทิพนารี วีรวัฒโนดม",
      "艺名：Namtan（น้ำตาล）",
      "中文昵称：糖妹、老糖",
      "出生日期：1996年7月1日",
      "年龄：30岁（2026年）",
      "出生地：泰国大城府（Ayutthaya）",
      "国籍：泰国",
      "身高：169 cm",
      "职业：演员、主持人",
      "经纪公司：GMMTV",
      "Instagram：@namtan.tipnaree",
      "X：@NamtanTipnaree",
      "TikTok：@namtantipnaree"
    ],

    enFacts: [
      "Full Name: Tipnaree Weerawatnodom",
      "Thai Name: ทิพนารี วีรวัฒโนดม",
      "Nickname: Namtan (น้ำตาล)",
      "Chinese Nicknames: Tang Mei / Lao Tang",
      "Date of Birth: July 1, 1996",
      "Age: 30 (as of 2026)",
      "Place of Birth: Ayutthaya, Thailand",
      "Nationality: Thai",
      "Height: 169 cm",
      "Occupation: Actress and Television Host",
      "Agency: GMMTV",
      "Instagram: @namtan.tipnaree",
      "X: @NamtanTipnaree",
      "TikTok: @namtantipnaree"
    ]
  },

  film: {
    name: "Film Rachanun Mahawan",
    image: "images/film.jpg",

    zh: "Film Rachanun Mahawan 是一位泰国女演员及模特，出生于2000年7月14日，目前隶属于 GMMTV。她以小麦色肌肤、甜美笑容、温柔气质和细腻的演技受到粉丝喜爱。她出演过《2gether》《Home School》和《Pluto》等作品。她与 Namtan Tipnaree 组成的 NamtanFilm 是深受粉丝喜爱的 GL 荧幕搭档。",

    en: "Film Rachanun Mahawan is a Thai actress and model born on July 14, 2000. She is currently under GMMTV. Known for her beautiful tan skin, sweet smile, gentle personality, and expressive acting, she has appeared in popular series such as 2gether, Home School, and Pluto. Her on-screen partnership with Namtan Tipnaree, known as NamtanFilm, has become a fan favorite.",

    zhFacts: [
      "全名：Rachanun Mahawan",
      "泰文名：รชานันท์ มหาวรรณ์",
      "艺名：Film（ฟิล์ม）",
      "中文昵称：拉查、小影、影咪、影妹",
      "出生日期：2000年7月14日",
      "年龄：26岁（2026年）",
      "国籍：泰国",
      "出生地：泰国难府（Nan）",
      "身高：164 cm",
      "体重：46 kg",
      "职业：演员、模特",
      "经纪公司：GMMTV",
      "Instagram：@fr.racha",
      "X：@filmracha",
      "TikTok：@fr.racha"
    ],

    enFacts: [
      "Full Name: Rachanun Mahawan",
      "Thai Name: รชานันท์ มหาวรรณ์",
      "Nickname: Film (ฟิล์ม)",
      "Chinese Nicknames: Film, Racha",
      "Date of Birth: July 14, 2000",
      "Age: 26 (as of 2026)",
      "Nationality: Thai",
      "Place of Birth: Nan, Thailand",
      "Height: 164 cm",
      "Weight: 46 kg",
      "Occupation: Actress and Model",
      "Agency: GMMTV",
      "Instagram: @fr.racha",
      "X: @filmracha",
      "TikTok: @fr.racha"
    ]
  },

  lunar: {
    name: "LUNAR (ลูน่า)",
    image: "images/lunar.jpg",

    zh: "LUNAR（ลูน่า）是泰国 GMMTV 为 Namtan Tipnaree 和 Film Rachanun 打造的官方吉祥物，于2024年12月7日正式公开。它是一只结合了刚破壳的小鸭子与胖嘟嘟熊猫特点的可爱小动物，左耳戴着一朵勿忘我。LUNAR 的名字代表着“Love U Namtan And Rachanun”，象征着 Namtan、Film 与粉丝之间的爱与陪伴。它是 NamtanFilm 家庭中深受喜爱的小宝贝。",

    en: "LUNAR (ลูน่า) is the official mascot of Thai actresses Namtan Tipnaree and Film Rachanun, created by GMMTV and officially introduced on December 7, 2024. LUNAR is an adorable character combining a newly hatched baby duck and a chubby panda, with a forget-me-not flower on its left ear. Its name stands for “Love U Namtan And Rachanun”, symbolizing the love and connection between Namtan, Film, and their fans. It is the beloved mascot of the NamtanFilm family.",

    zhFacts: [
      "名称：LUNAR（ลูน่า）",
      "身份：NamtanFilm 官方吉祥物",
      "公开日期：2024年12月7日",
      "设计灵感：刚破壳的小鸭子与胖嘟嘟熊猫",
      "标志：左耳上的勿忘我",
      "名字含义：Love U Namtan And Rachanun"
    ],

    enFacts: [
      "Name: LUNAR (ลูน่า)",
      "Role: Official NamtanFilm mascot",
      "Officially introduced: December 7, 2024",
      "Inspired by a newly hatched baby duck and a chubby panda",
      "Signature detail: A forget-me-not flower on its left ear",
      "Name meaning: Love U Namtan And Rachanun"
    ]
  }
};

let currentProfile = null;

function renderProfileDetail(key) {
  const box = $("#profileDetail");

  if (!key) {
    box.innerHTML = `<div class="detail-placeholder"><span>✦</span><p>${t("profilePrompt")}</p></div>`;
    return;
  }

  const p = profiles[key];
  const facts = lang === "zh" ? p.zhFacts : p.enFacts;

  box.innerHTML = `
    <div class="detail-content">
      <img src="${p.image}" alt="${p.name}"
        onerror="this.src='https://placehold.co/500x600/e8f8fc/173d50?text=${key}.jpg'">

      <div>
        <p class="eyebrow">PROFILE / ${key.toUpperCase()}</p>
        <h3>${p.name}</h3>
        <p>${p[lang]}</p>

        <div class="bio-columns">
          <div>
            <h4>${lang === "zh" ? "个人资料" : "PROFILE DETAILS"}</h4>
            <ul>${facts.map(x => `<li>${x}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

$$("[data-profile]").forEach(btn => {
  btn.addEventListener("click", () => {
    currentProfile = btn.dataset.profile;
    renderProfileDetail(currentProfile);

    $("#profileDetail").scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
});

/* =========================
   SCHEDULE
========================= */

const scheduleEvents = [
  {
    date: "2026-12-11",
    title: "JOURNAL BODY OIL UNWRAP FESTIWOW WITH JUNIOR & LUNAR",
    time: "20:00 (Bangkok time)",
    place: "Live on TikTok: @Journalboutiqueth",
    who: "lunar"
  },
  {
    date: "2026-12-12",
    title: "Hello Sunshine, Hello Best Skin with Film & Lunar",
    time: "12:00–13:00 (Bangkok time)",
    place: "Live on L’Oréal Shopee Live",
    who: "filmlunar"
  },
  {
    date: "2026-12-12",
    title: "INFINITY Medical Clinic",
    time: "17:00 (Bangkok time)",
    place: "Central RAMA 3",
    who: "lunar"
  },
  {
    date: "2026-12-13",
    title: "NAMTANFILM - DOUBLE TROUBLE WITH LUNAR IN HO CHI MINH CITY",
    time: "16:00 (Vietnam time)",
    place: "C30 Stage, Ho Chi Minh City",
    who: "all"
  },
  {
    date: "2026-12-17",
    title: "Canon SELPHY QX20 with LUNAR",
    time: "13:00 (Bangkok time)",
    place: "GMM Grammy Place, Bangkok",
    who: "lunar"
  },
  {
    date: "2026-12-20",
    title: "FILM & LUNAR 1st FAN MEETING IN KUALA LUMPUR",
    time: "15:30 (Malaysia time)",
    place: "JioSpace, Kuala Lumpur",
    who: "filmlunar"
  },
  {
    date: "2026-12-21",
    title: "MAMA OK ROSE' ลองgevity สวนเบญจสิริ",
    time: "18:00 (Bangkok time)",
    place: "Benchasiri Park, Bangkok",
    who: "lunar"
  },
  {
    date: "2026-12-22",
    title: "GrabFood ถูกกว่าซัวร์ กับ LUNAR AVOCEAN TOMAFOX JUMMO",
    time: "18:00 (Bangkok time)",
    place: "Live on Facebook /YouTube: GMMTV | Facebook: GrabTH",
    who: "lunar"
  },
  {
    date: "2026-12-24",
    title: "NESVITAxNamtanLIVE",
    time: "12:00 (Bangkok time)",
    place: "LIVE on Shopee: Nestle Food & Beverages Official",
    who: "namtan"
  },
  {
    date: "2026-12-24",
    title: "SF Friends Screening Marvel Studios' Avengers: Doomsday",
    time: "17:30 (Bangkok time)",
    place: "SFW CentralWorld, WORLD MAX CINEMA",
    who: "all"
  },
  {
    date: "2026-12-24",
    title: "KING POWER CELEBRATION 2027: LET THE JOY MOVE YOU",
    time: "18:00 (Bangkok time)",
    place: "King Power Rangnam",
    who: "lunar"
  },
  {
    date: "2026-12-27",
    title: "2.2 ไบเทอร์โบ โชว์หยุดโลก",
    time: "15:00 (Bangkok time)",
    place: "Activity Area, 1* Floor, Central Khon Kaen",
    who: "lunar"
  },
  {
    date: "2026-12-29",
    title: "NESVITA×FilmxGodjiLIVE",
    time: "19:00 (Bangkok time)",
    place: "Live on TikTok: Shop at Nestle",
    who: "film"
  },
  {
    date: "2026-12-31",
    title: "Siam Paragon The Magical Celebration 2027",
    time: "21:00 (Bangkok time)",
    place: "Parc Paragon,MF",
    who: "lunar"
  },
  {
    date: "2027-01-02",
    title: "THE MALL LIFESTORE THE GREAT HAPPY NEW YEAR",
    time: "18:00 (Bangkok time)",
    place: "M LIFESTYLE HALL ชั้น 1 เดอะมอลล์ไลฟ์สโตร์ งามวงศ์วาน (1st Floor, The Mall Lifestore Ngamwongwan)",
    who: "lunar"
  },
  {
    date: "2027-01-17",
    title: "Hair Bestie Party with Film & Lunar",
    time: "TBA",
    place: "VE/LA Studio สุขุมวิท 49",
    who: "filmlunar"
  },
  {
    date: "2027-01-23",
    title: "NamtanFilm Glamorous FANCON in Macao",
    time: "17:00 (Macao Time)",
    place: "The Londoner Theatre 倫敦人劇場",
    who: "duo"
  },
  {
    date: "2027-01-28",
    title: "AVOCADO x NAMTAN : LUCKY FAN EVENT",
    time: "TBA",
    place: "private event",
    who: "namtan"
  },
  {
    date: "2027-02-13",
    title: "2027 NAMTAN & FILM 1ST FAN MEETING IN SEOUL",
    time: "15:00 (Korea time)",
    place: "Seoul",
    who: "all"
  },
  {
    date: "2027-02-27",
    title: "ULLAVEE LOVE BEYOND TIME CONCERT",
    time: "18:00	 (Bangkok time)",
    place: "BITEC, Bangna Hall 98-99",
    who: "lunar"
  },
  {
    date: "2027-02-28",
    title: "ULLAVEE LOVE BEYOND TIME CONCERT",
    time: "18:00	 (Bangkok time)",
    place: "BITEC, Bangna Hall 98-99",
    who: "lunar"
  },
  {
    date: "2027-03-20",
    title: "BLUSH BLOSSOM FAN FEST 2026: MIDNIGHT BLOOM IN SINGAPORE",
    time: "18:00 (Singapore time)",
    place: "Singapore",
    who: "duo"
  }
];

const whoLabel = {
  namtan: "Namtan Tipnaree",
  film: "Film Rachanun",
  duo: "NamtanFilm",
  lunar: "Lunar",
  all: "NamtanFilm + Lunar",
  filmlunar: "Film Rachanun + Lunar",
  namtanlunar: "Namtan Tipnaree + Lunar",
};

let shownYear = 2026;
let shownMonth = 11;
let selectedDate = null;

function dateKey(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function renderCalendar() {
  const cal = $("#calendar");
  if (!cal) return;

  const date = new Date(shownYear, shownMonth, 1);
  const days = new Date(shownYear, shownMonth + 1, 0).getDate();
  const offset = date.getDay();

  $("#calendarMonth").textContent = date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : "en-US",
    { month: "long", year: "numeric" }
  );

  const weekdays = lang === "zh"
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  cal.innerHTML = weekdays.map(d => `<div class="calendar-weekday">${d}</div>`).join("");

  for (let i = 0; i < offset; i++) {
    cal.insertAdjacentHTML("beforeend", '<div class="calendar-day empty"></div>');
  }

  for (let d = 1; d <= days; d++) {
  const key = dateKey(shownYear, shownMonth, d);
  const ev = scheduleEvents.filter(e => e.date === key);

    const barRows = ev.map(e => {
      if (e.who === "all") {
        return ["duo", "lunar"];
      }

      if (e.who === "filmlunar") {
        return ["film", "lunar"];
      }

      if (e.who === "namtanlunar") {
        return ["namtan", "lunar"];
      }

      return e.who === "duo"
        ? ["duo"]
        : [e.who];
    });
    
    cal.insertAdjacentHTML("beforeend", `
    <button class="calendar-day ${ev.length ? "has-event" : ""} ${selectedDate === key ? "selected" : ""}"
      data-date="${key}" type="button">
      <span class="day-number">${d}</span>
      <span class="day-bars">
      ${barRows.map(row => `
      <span class="day-bar-row">
      ${row.map(type => `<i class="day-bar ${type}"></i>`).join("")}
      </span>
      `).join("")}
      </span>
    </button>
  `);
}



  $$(".calendar-day[data-date]").forEach(b => {
    b.addEventListener("click", () => {
      selectedDate = b.dataset.date;
      renderCalendar();
      renderEventList(selectedDate);
    });
  });

  renderEventList(
    selectedDate && selectedDate.startsWith(
      `${shownYear}-${String(shownMonth + 1).padStart(2, "0")}`
    ) ? selectedDate : null
  );
}

function renderEventList(filterDate) {
  const list = $("#eventList");

  const events = scheduleEvents.filter(e =>
    e.date.startsWith(`${shownYear}-${String(shownMonth + 1).padStart(2, "0")}`) &&
    (filterDate ? e.date === filterDate : true)
  );

  if (!events.length) {
    list.innerHTML = `<p class="detail-placeholder">${t("noEvents")}</p>`;
    return;
  }

  list.innerHTML = events.map(e => `
    <article class="event-card">
      <div class="event-date">
        ${new Date(e.date + "T12:00:00").toLocaleDateString(
          lang === "zh" ? "zh-CN" : "en-US",
          { month: "short", day: "numeric" }
        )}
      </div>

      <div>
        <h4>${e.title}</h4>
        <p>${e.time}</p>
        <p>${e.place}</p>
        <span class="event-tag">${whoLabel[e.who]}</span>
      </div>
    </article>
  `).join("");
}

$("#prevMonth").addEventListener("click", () => {
  shownMonth--;

  if (shownMonth < 0) {
    shownMonth = 11;
    shownYear--;
  }

  selectedDate = null;
  renderCalendar();
});

$("#nextMonth").addEventListener("click", () => {
  shownMonth++;

  if (shownMonth > 11) {
    shownMonth = 0;
    shownYear++;
  }

  selectedDate = null;
  renderCalendar();
});

/* =========================
   SERIES
========================= */


const series=[
 {
   title:"Last Twilight (2023)",
   namtan:"Phojai",
   film:"Gee",
   disabled:true,
   image:"images/Last%20Twilight.jpg"
 },
 {
   title:"Ploy's Yearbook (2024)",
   namtan:"Ploy Ploypang",
   film:"Ploy Pandara",
   disabled:true,
   image:"images/Ploy's%20Yearbook.jpg"
 },
 {
   title:"Pluto (2024)",
   namtan:"Ai-oon | Ob-oom Ingsamak",
   film:"May Methawi",
   video:"cBq6p5lMxvg",
   label:"Official Trailer",
   image:"images/Pluto.jpg"
 },
 {
   title:"Girl Rules (2025)",
   namtan:"Prim",
   film:"Bambi",
   video:"lDUD3omAlHA",
   label:"Official Trailer",
   image:"images/Girl%20Rules.jpg"
 },
 {
   title:"Her",
   namtan:"Apo",
   film:"Porpan",
   video:"OXfExloO350",
   label:"Official Pilot",
   image:"images/Her.jpg"
 },
 {
   title:"Lost In Your Eyes",
   namtan:"Plum",
   film:"Mild",
   video:"TtMyOQrVHGE",
   label:"Official Pilot",
   image:"images/Lost%20in%20your%20eyes.jpg"
 }
];



function renderSeries(){
  $("#seriesGrid").innerHTML=series.map((s,i)=>`
    <article class="series-card ${s.disabled?"disabled":""}">
      <div class="series-poster">
        ${s.image
          ? `<img src="${s.image}" alt="${s.title} poster">`
          : `<span>${s.title}</span>`
        }
      </div>

      <div class="series-info">
        <h3>${s.title}</h3>
        <p>${lang==="zh"?"Namtan 饰演":"Namtan as"} ${s.namtan}</p>
        <p>${lang==="zh"?"Film 饰演":"Film as"} ${s.film}</p>
        <button data-series="${i}" ${s.disabled?"disabled":""}>
          ${s.disabled?t("notClickable"):t("viewTrailer")}
        </button>
      </div>
    </article>
  `).join("");

  $$("[data-series]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const s=series[Number(btn.dataset.series)];
      if(!s.video)return;

      $("#modalTitle").textContent=s.title;
      $("#modalMeta").innerHTML=`
        <p>${lang==="zh"?"Namtan 饰演":"Namtan as"} ${s.namtan} ·
        ${lang==="zh"?"Film 饰演":"Film as"} ${s.film}</p>
        <p>${s.label}</p>
      `;

      $("#modalVideo").innerHTML=`
        <iframe src="https://www.youtube-nocookie.com/embed/${s.video}"
          title="${s.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>
      `;

      $("#seriesModal").classList.add("open");
      $("#seriesModal").setAttribute("aria-hidden","false");
    });
  });
}


$$("[data-close-modal]").forEach(el => {
  el.addEventListener("click", closeModal);
});

function closeModal() {
  $("#seriesModal").classList.remove("open");
  $("#seriesModal").setAttribute("aria-hidden", "true");
  $("#modalVideo").innerHTML = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

/* =========================
   FAN MEETING ARCHIVE
========================= */

const fanmeetings = [
  ["BLUSH BLOSSOM FAN FEST 2026: MIDNIGHT BLOOM IN SINGAPORE","2027-03-20","https://x.com/sanyansiyu29/status/2129063220316946522?a=1jBKqmplhRB-4ecP5kE"],
  ["2027 NAMTAN & FILM 1ST FAN MEETING IN SEOUL","2027-02-13","https://x.com/GMMTV/status/2120396102759280798?a=lHPfyEEx9NdJqlJ_33w"],
  ["NamtanFilm Glamorous FANCON in Macao","2027-01-23","https://x.com/GMMTV/status/2133879952844202324?a=GkYAJljlK3rNVN_pZm8&s=20"],
  ["FILM & LUNAR 1st FAN MEETING IN KUALA LUMPUR","2026-12-20","https://x.com/sanyansiyu29/status/2113450360065134670?a=d3mQDKQCp2LtgbofKKk"],
  ["NAMTANFILM - DOUBLE TROUBLE WITH LUNAR IN HO CHI MINH CITY","2026-12-03","https://x.com/GMMTV/status/2116395565508632585?a=ayLE7RIv95tFdmrhrwI"],
  ["NAMTANFILM GLAMOROUS FANCON","2026-11-13 & 2026-11-14","https://x.com/GMMTV/status/2098655032975704395?a=cVr9vi7KFE4yY5SscyQ"],
  ["Blush Blossom Fan Fest 2026 in Kaohsiung","2026-11-07","https://x.com/GMMTV/status/2090661230050672850?a=WkPilgLsWU4bMQKFnpU"],
  ["2026 Blush Blossom Fan Fest · Midnight Bloom in Macau","2026-10-24","https://x.com/GMMTV/status/2093598941455556878?a=oxYX23lVbfcauwSCbzI"],
  ["GIRL RULES FAN MEETING IN MANILA","2026-10-03","https://x.com/GMMTV/status/2075869833246495230?a=CU8T_ck7Cp17FpKvM2A"],
  ["GIRL RULES FAN MEETING IN TAIPEI 2026","2026-08-15","https://x.com/GMMTV/status/2056698884274204862?a=eeyCc8broMWk_9dwuno"],
  ["GIRL RULES FAN MEETING IN MACAU 2026","2026-08-08","https://x.com/GMMTV/status/2059582473663615430?a=lontVhkypmlY9aF4O08"],
  ["GIRL RULES FAN MEETING IN SINGAPORE 2026","2026-08-01","https://x.com/GMMTV/status/2056253451487563876?a=1OB7RRWGgU-lLxEvDeU"],
  ["命中注定 A Touch of Destiny with Namtan","2026-07-26","https://x.com/GMMTV/status/2074757879228166173?a=78L6TrINlX-iBr78GV0"],
  ["甜蜜邂逅 Sweet Encounter with Film","2026-07-25","https://x.com/GMMTV/status/2074757879366664354?a=sMCcbRcY8A9_lrz7EOE"],
  ["GIRL RULES FAN MEETING IN SEOUL","2026-07-04","https://x.com/GMMTV/status/2055952121871397274?a=ANJ0mXyOdz9dpRvQM5A"],
  ["Namtan Film 1st Fan Meeting in Madrid","2026-06-21","https://x.com/GMMTV/status/2011777891940327870?a=lzpk9CnAcn7LWSotd9I"],
  ["Blush Blossom Fan Fest 2026 : Midnight Bloom","2026-06-13 & 2026-06-14","https://x.com/GMMTV/status/2041712681909153996?a=rYYrAdFyXw2gH2Dm8gw"],
  ["Framed in Love: NamtanFilm Fanmeeting in Hong Kong 2026","2026-04-05","https://x.com/GMMTV/status/2025510879501177308?a=GG6PlVNtaSHftak_hJc"],
  ["GMMTV FANDAY 30 IN OSAKA","2026-03-15","https://x.com/GMMTV/status/2010285914355077315?a=nSeeZItk-esERgtMol8"],
  ["NamtanFilm Fan Meeting in Taipei 2026","2026-01-18","https://x.com/RoverFilmX/status/1991386298012299460?a=nldiJkd6FGkeSA4kRRc"],
  ["2025 Blush Blossom Fan Fest In Macau","2025-11-30","https://x.com/GMMTV/status/1968181622534287506?a=7YjBA3Nu1Utz82DEM-Q"],
  ["Destiny’s Harbour: NamtanFilm 1st Fan Meeting in Singapore","2025-11-01","https://x.com/GMMTV/status/1971031904431337497?a=oNa_q1KztsQ5CjiMZL4"],
  ["Starry Night: NamtanFilm 1st Fanmeeting in Hong Kong","2025-08-10","https://x.com/GMMTV/status/1937782820409344169?a=g_XamPpWegH0uXrRzE8"],
  ["NAMTAN FILM 1ST FAN MEETING IN MANILA","2025-07-18","https://x.com/GMMTV/status/1920773237945815176?a=HQogZdEnS2qgKAxrhYY"],
  ["2025 NAMTANFILM 1st FANMEETING in TAIPEI","2025-07-11","https://x.com/GMMTV/status/1931278417875599495?a=Bd-izumX1Wou7cA1UQc"],
  ["BLUSH BLOSSOM FAN FEST","2025-06-28 & 2025-06-29","https://x.com/GMMTV/status/1909909205076881766?a=oz37DMDnkSWN5Sfw_3E"],
  ["梦幻假期 - Film Fan Appreciation Party","2025-06-01","https://x.com/GMMTV/status/1915692888450883612?a=XPGh8sLZQzUlc4etMdU"],
  ["甜蜜旅程 - Namtan Fan Appreciation Party","2025-05-31","https://x.com/GMMTV/status/1915692746506981566?a=q7taYL5Xa9ZWYury3ls"],
  ["The 25th Thai Festival Tokyo 2025 Special Fanmeeting","2025-05-09","https://x.com/GMMTV/status/1903008809444077640?a=-2KN8RHbURfs3f8dxXo"],
  ["NamtanFilm Fanmeeting in Macao","2025-04-20","https://x.com/GMMTV/status/1901593584941555737?a=gTXDd_lHmNlIIYs2mBs"],
  ["星辰共路-Film Fan Meeting in Fuzhou","2025-04-13","https://x.com/GMMTV/status/1906226271614628247?a=Ae-Ac0Gwg0aNB8e6yLA"],
  ["心之所向-Namtan Fan Meeting in Fuzhou","2025-04-12","https://x.com/GMMTV/status/1906225102179713234?a=e9GDsLqG--HgCDJpfLQ"],
  ["MY MUSES - NAMTANFILM 1ST FANMEETING IN VIETNAM","2025-03-29","https://x.com/GMMTV/status/1896787746255245553?a=NGzVoTbB0h_Z31A3Bvs"],
  ["NAMTANFILM PRINCESS’S TALE FAN MEETING","2025-03-08 & 2025-03-09","https://x.com/GMMTV/status/1888450107387064706?a=i8AVx_JF-SK3o9a11PI"],
  ["FILM 1ST FAN MEETING IN NANNING","2025-02-16","https://x.com/GMMTV/status/1882662333211910624?a=ZQTgfozfk1cUJ83rC5Y"],
  ["NAMTAN 1ST FAN MEETING IN NANNING","2025-02-15","https://x.com/GMMTV/status/1882662199686259171?a=f-kX4lEAbVpMYSI6HB0"],
  ["GMMTV FANDAY 16 IN CAMBODIA","2025-01-26","https://x.com/GMMTV/status/1856658222230422000?a=fgTCrF18XMHZn3lOAeE"],
  ["Pluto Final EP. FAN MEETING","2025-01-04","https://x.com/GMMTV/status/1867945305901298077?a=w4db7HjRUEdQf1y_I64"]
];

function renderFanmeetings() {
  $("#fanmeetingList").innerHTML = fanmeetings.map((m, i) => `
    <li>
      <span class="meeting-number">${String(37 - i).padStart(2, "0")}</span>
      <div>
        <a class="meeting-link" href="${m[2]}" target="_blank" rel="noopener">
          ${m[0]} ↗
        </a>
        <time class="meeting-date">${m[1]}</time>
      </div>
    </li>
  `).join("");
}

/* =========================
   FANCON & MUSIC VIDEOS
========================= */

const fanconVideos = [
  ["FULL SPOT", "L0LOI8v7eWU"],
  ["BEHIND THE SCENES", "H8c8XYwefl0"],
  ["GMMTV LIVE HOUSE", "XAwT0B8I_iU"]
];

const musicVideos = [
  ["Pluto", "I_wl4yurk1U"],
  ["A Princess' Tale", "AMzlTbjBLDo"],
  ["Your Story", "hsvQg5JSDHU"],
  ["Somewhere Only We Know", "XxdiiAnTUxo"],
  ["Linger", "saSPFSwHbrk"],
  ["Favourite Toxic", "8SPnMnuqzYE"],
  ["Girl Rules", "cOvvSf-XhE4"],
  ["Blooming Blossom", "uBI4Gh595sc"]
];

function renderVideos(selector, items) {
  $(selector).innerHTML = items.map(([title, id]) => `
    <article class="video-card">
      <iframe
        class="video-frame"
        src="https://www.youtube-nocookie.com/embed/${id}"
        title="${title}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
      <h3>${title}</h3>
    </article>
  `).join("");
}

/* =========================
   INITIALIZE WEBSITE
========================= */

renderVideos("#fanconVideos", fanconVideos);
renderVideos("#musicVideos", musicVideos);

renderSeries();
renderFanmeetings();
renderCalendar();
