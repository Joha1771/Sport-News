"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const minbarNews = [
  {
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    author: null as string | null,
    title:
      "Жаҳон чемпионати Олтин тўп ғолибини аниқлашда қанчалик таъсир ўтказади?",
    href: "https://www.sports.uz/news/view/jahon-chempionati-oltin-top-golibini-aniqlashda-qanchalik-tasir-otkazadi-23-04-2026",
    date: "23.04.2026 11:33",
    comments: 0,
  },
  {
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    author: "Шуҳратбек Жўраев" as string | null,
    title:
      'Маҳмуд Махамаджонов: "Биз у ерга шунчаки бормаймиз, ғалаба учун борамиз"',
    href: "https://www.sports.uz/news/view/mahmud-maxamadjonov-biz-u-erga-shunchaki-bormaymiz-galaba-uchun-boramiz-22-04-2026",
    date: "23.04.2026 00:04",
    comments: 0,
  },
  {
    category: "Авто/Мото",
    categoryHref: "https://www.sports.uz/news/automobile",
    author: null as string | null,
    title:
      "Формула-1 регламентига ўзгартиришлар киритилди: Энди пойгалар қандай ўтказилади?",
    href: "https://www.sports.uz/news/view/formula-1-reglamentiga-ozgartirishlar-kiritildi-endi-poygalar-qanday-otkaziladi-22-04-2026",
    date: "22.04.2026 20:31",
    comments: 0,
  },
  {
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    author: null as string | null,
    title: "Роналду АЛ-Насрдан кетишини расман тасдиқлади",
    href: "https://www.sports.uz/news/football",
    date: "21.04.2026 18:20",
    comments: 2,
  },
  {
    category: "Теннис",
    categoryHref: "https://www.sports.uz/news/tennis",
    author: null as string | null,
    title: "Джокович Мадрид очиқ турнирида рекорд ўрнатди",
    href: "https://www.sports.uz/news/tennis",
    date: "20.04.2026 15:10",
    comments: 1,
  },
  {
    category: "Баскетбол",
    categoryHref: "https://www.sports.uz/news/basketball",
    author: null as string | null,
    title: "НБА плей-офф: Голден Стейт Лейкерсни мағлуб этди",
    href: "https://www.sports.uz/news/basketball",
    date: "19.04.2026 22:00",
    comments: 4,
  },
  {
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    author: "Жамшид Турсунов" as string | null,
    title: "Ўзбекистон терма жамоаси Осиё кубогига тайёрланмоқда",
    href: "https://www.sports.uz/news/football",
    date: "18.04.2026 10:45",
    comments: 3,
  },
];

const interestingNews = [
  {
    img: "https://media.sports.uz/thumbnails/69e8bb7faf434_7b665585_300x180.jpg",
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    date: "22.04.2026 17:13",
    comments: 0,
    title: "Гвардиола Ҳусановнинг жамоа учун аҳамиятини белгилади",
    href: "https://www.sports.uz/news/view/gvardiola-husanovning-mavsumning-eng-muhim-pallasidagi-oyiniga-qanday-baho-berdi-22-04-2026",
  },
  {
    img: "https://media.sports.uz/thumbnails/69e82f6e0b661_c915cffa_300x180.jpg",
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    date: "22.04.2026 07:16",
    comments: 0,
    title: "Энг зўри Ҳусанов! Англияда неча нафар осиёлик футболчи бор?",
    href: "https://www.sports.uz/news/view/eng-zori-husanov-angliyada-necha-nafar-osiyolik-futbolchi-bor-22-04-2026",
  },
  {
    img: "https://media.sports.uz/thumbnails/69e8c5e567598_eaa883fd_300x180.jpg",
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    date: "22.04.2026 17:58",
    comments: 0,
    title:
      'Расман: Элдор Шомуродов "Истанбул Башакшехир"га тўлиқ трансфер қилинди',
    href: "https://www.sports.uz/news/view/rasman-eldor-shomurodov-istanbul-bashakshexirga-toliq-transfer-qilindi-22-04-2026",
  },
  {
    img: "https://media.sports.uz/thumbnails/69e7fc3d5d5aa_a798eb8e_300x180.jpg",
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    date: "22.04.2026 03:37",
    comments: 0,
    title: "Суперлига. Бугун 9-тур старт олади",
    href: "https://www.sports.uz/news/view/superliga-bugun-9-tur-start-oladi-22-04-2026",
  },
  {
    img: "https://media.sports.uz/thumbnails/69e7ce9eadd9e_11e40151_300x180.jpg",
    category: "Футбол",
    categoryHref: "https://www.sports.uz/news/football",
    date: "22.04.2026 00:23",
    comments: 0,
    title:
      "Про лига. 4-тур учрашувлари якунланди. Турнир жадвалидаги холат билан танишинг",
    href: "https://www.sports.uz/news/view/pro-liga-4-tur-uchrashuvlari-yakunlandi-turnir-jadvalidagi-xolat-bilan-tanishing-22-04-2026",
  },
];

const leagues = [
  {
    name: "АПЛ",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    color: "#3d195b",
    matches: [
      { date: "26 апр", home: "Арсенал", away: "Челси", time: "17:00" },
      { date: "27 апр", home: "Манч. Сити", away: "Тоттенхэм", time: "19:00" },
      { date: "03 май", home: "Ливерпул", away: "Эвертон", time: "17:30" },
      { date: "04 май", home: "Челси", away: "Манч. Юн.", time: "19:00" },
      { date: "10 май", home: "Арсенал", away: "Манч. Сити", time: "17:30" },
      { date: "17 май", home: "Ливерпул", away: "Арсенал", time: "17:00" },
    ],
  },
  {
    name: "Ла Лига",
    flag: "🇪🇸",
    color: "#ee8707",
    matches: [
      { date: "26 апр", home: "Реал Мадрид", away: "Барселона", time: "21:00" },
      { date: "27 апр", home: "Атлетико", away: "Севилья", time: "19:00" },
      { date: "03 май", home: "Барселона", away: "Вильярреал", time: "21:00" },
      { date: "04 май", home: "Реал Мадрид", away: "Атлетико", time: "20:00" },
      { date: "11 май", home: "Севилья", away: "Барселона", time: "21:00" },
      { date: "18 май", home: "Атлетико", away: "Реал Мадрид", time: "21:00" },
    ],
  },
  {
    name: "Серия А",
    flag: "🇮🇹",
    color: "#024494",
    matches: [
      { date: "26 апр", home: "Интер", away: "Ювентус", time: "20:45" },
      { date: "27 апр", home: "Милан", away: "Рома", time: "18:00" },
      { date: "04 май", home: "Наполи", away: "Интер", time: "20:45" },
      { date: "05 май", home: "Ювентус", away: "Лацио", time: "18:00" },
      { date: "11 май", home: "Рома", away: "Милан", time: "20:45" },
      { date: "18 май", home: "Интер", away: "Наполи", time: "20:45" },
    ],
  },
  {
    name: "Суперлига",
    flag: "🇺🇿",
    color: "#1a6b3c",
    matches: [
      { date: "25 апр", home: "Пахтакор", away: "Навбахор", time: "18:00" },
      { date: "26 апр", home: "Локомотив", away: "Бунёдкор", time: "17:00" },
      { date: "02 май", home: "Насаф", away: "Пахтакор", time: "18:00" },
      { date: "03 май", home: "Бунёдкор", away: "Кизилкум", time: "17:00" },
      { date: "09 май", home: "Пахтакор", away: "Локомотив", time: "18:00" },
      { date: "16 май", home: "Навбахор", away: "Насаф", time: "17:00" },
    ],
  },
  {
    name: "Бундеслига",
    flag: "🇩🇪",
    color: "#d20515",
    matches: [
      { date: "26 апр", home: "Бавария", away: "Боруссия Д", time: "17:30" },
      { date: "27 апр", home: "Лейпциг", away: "Леверкузен", time: "15:30" },
      { date: "03 май", home: "Боруссия Д", away: "Вердер", time: "15:30" },
      { date: "04 май", home: "Бавария", away: "Штутгарт", time: "17:30" },
      { date: "10 май", home: "Леверкузен", away: "Бавария", time: "17:30" },
      { date: "17 май", home: "Боруссия Д", away: "Лейпциг", time: "15:30" },
    ],
  },
];

function getDailyNews() {
  const dayIndex = Math.floor(Date.now() / 86400000);
  const offset = dayIndex % (minbarNews.length - 2);
  return minbarNews.slice(offset, offset + 3);
}

export default function HeroSection() {
  const todayMinbar = getDailyNews();
  const [activeLeague, setActiveLeague] = useState(0);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        {/* LEFT SIDEBAR — Football schedule */}
        <aside className="schedule-sidebar">
          <div className="schedule-card">
            <div className="schedule-header">
              <SoccerIcon />
              <span>Жадвал</span>
            </div>
            {/* League buttons stacked vertically */}
            <div className="schedule-league-list">
              {leagues.map((lg, i) => (
                <button
                  key={lg.name}
                  onClick={() => setActiveLeague(i)}
                  className={
                    "sched-league-btn" + (activeLeague === i ? " active" : "")
                  }
                  style={
                    activeLeague === i
                      ? { borderLeftColor: lg.color, color: lg.color }
                      : {}
                  }
                >
                  <span className="sched-flag">{lg.flag}</span>
                  <span>{lg.name}</span>
                </button>
              ))}
            </div>
            <div className="sched-month-label">Апрель – Май 2026</div>
            <div className="matches-list">
              {leagues[activeLeague].matches.map((m, i) => (
                <div key={i} className="match-row-v">
                  <div className="match-row-v-top">
                    <span className="match-date">{m.date}</span>
                    <span
                      className="match-time-v"
                      style={{ background: leagues[activeLeague].color }}
                    >
                      {m.time}
                    </span>
                  </div>
                  <div className="match-row-v-teams">
                    <span className="team-home-v">{m.home}</span>
                    <span className="match-vs">vs</span>
                    <span className="team-away-v">{m.away}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER — Featured article */}
        <div className="hero-center">
          <div className="hero-featured">
            <div className="hero-featured-inner">
              <Image
                src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80"
                alt="Featured sports news"
                fill
                className="hero-featured-img"
                priority
              />
              <div className="hero-featured-overlay" />
              <div className="hero-featured-content">
                <Link
                  href="https://www.sports.uz/news/football"
                  className="hero-cat-badge"
                >
                  Футбол
                </Link>
                <h1 className="hero-title">
                  Ўзбекистон терма жамоаси АФК Осиё кубогида гуруҳ босқичини
                  муваффақиятли якунлади
                </h1>
                <div className="hero-meta">
                  <span>
                    <ClockIcon /> 23.04.2026
                  </span>
                  <span>
                    <CommentIcon /> 14 изоҳ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="hero-sidebar">
          <div className="widget widget-dark">
            <div className="widget-header-dark">Минбар</div>
            <div className="widget-articles">
              {todayMinbar.map((item, i) => (
                <div key={i} className="widget-item">
                  <div className="widget-item-top">
                    <Link href={item.categoryHref} className="widget-cat">
                      {item.category}
                    </Link>
                    {item.author && (
                      <span className="widget-author">{item.author}</span>
                    )}
                  </div>
                  <Link href={item.href}>
                    <h5 className="widget-title">{item.title}</h5>
                  </Link>
                  <ul className="widget-info">
                    <li>
                      <ClockIcon />
                      {item.date}
                    </li>
                    <li>
                      <CommentIcon />
                      {item.comments}
                    </li>
                  </ul>
                </div>
              ))}
              <div className="widget-load-more">
                <Link href="/news/tribuna">
                  Барча блоглар <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>

          <div className="widget widget-light">
            <div className="widget-header-light">Ўқинг, қизиқ!</div>
            <div className="widget-interesting">
              {interestingNews.slice(0, 3).map((item, i) => (
                <div key={i} className="interest-item">
                  <div className="interest-img-wrap">
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={300}
                      height={180}
                      className="interest-img"
                      unoptimized
                    />
                    <Link href={item.categoryHref} className="interest-cat">
                      {item.category}
                    </Link>
                  </div>
                  <ul className="widget-info">
                    <li>
                      <ClockIcon />
                      {item.date}
                    </li>
                    <li>
                      <CommentIcon />
                      {item.comments}
                    </li>
                  </ul>
                  <Link href={item.href}>
                    <h5 className="interest-title">{item.title}</h5>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ClockIcon() {
  return (
    <svg
      className="icon-xs"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
function CommentIcon() {
  return (
    <svg
      className="icon-xs"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg
      className="icon-xs"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}
function SoccerIcon() {
  return (
    <svg
      className="icon-soccer"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}
