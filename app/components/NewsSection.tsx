"use client";

import React, { useState } from "react";
import Image from "next/image";

const sampleArticle = {
  category: "Футбол",
  categoryHref: "https://www.sports.uz/news/football",
  title:
    "Гвардиола Ҳусановнинг маvsumning энг муҳим палласидаги ўйинига қандай баҳо берди",
  date: "22.04.2026 17:13",
  author: "Спорт.уз таҳририяти",
  img: "https://media.sports.uz/thumbnails/69e8bb7faf434_7b665585_300x180.jpg",
  views: 4821,
  shares: 143,
  body: [
    "Манчестер Сити бош мураббийси Пеп Гвардиола матбуот конференциясида ўзбекистонлик ҳимоячи Абдукодир Ҳусановнинг жамоа учун аҳамиятига алоҳида тўхталди.",
    'Гвардиола: "Абдукодир ушбу мавсумда ниҳоятда муҳим бўлиб қолди. У ёш бўлишига қарамай, жамоанинг тажрибали ўйинчилари билан тенг даражада иш тутяпти. Бу ниҳоятда қийин иш.',
    'Яхши ҳимоя ва тез ўйин ўтказиш сифатларини намойиш этаётган Ҳусанов АПЛда ўзини тўлиқ исботлаб бўлди деб ўйлайман. Биз унга умид боғлаяпмиз".',
    "Эслатиб ўтамиз, Ҳусанов ушбу мавсумда 28 та расмий ўйинда мирза мавқеида чиқди ва жамоанинг энг яхши ҳимоячиларидан бири бўлди.",
  ],
  tags: ["Ҳусанов", "Манчестер Сити", "АПЛ", "Гвардиола"],
};

const initialComments = [
  {
    id: 1,
    user: "Отабек_фан",
    avatar: "О",
    avatarColor: "#2563eb",
    text: "Ҳусанов - биз учун ор ва ифтихор! Олдинга, Абдукодир!",
    date: "22.04.2026 18:02",
    likes: 24,
  },
  {
    id: 2,
    user: "Shahriyor1992",
    avatar: "Ш",
    avatarColor: "#16a34a",
    text: "Гвардиола каби катта мураббийдан бу сўзларни эшитиш жуда хурсандлик!",
    date: "22.04.2026 19:15",
    likes: 11,
  },
  {
    id: 3,
    user: "SportsAnalyst",
    avatar: "S",
    avatarColor: "#dc2626",
    text: "Amazing player, Uzbekistan is very proud of Abdukodur. Keep it up!",
    date: "22.04.2026 20:33",
    likes: 8,
  },
];

const relatedNews = [
  {
    title: "Энг зўри Ҳусанов! Англияда неча нафар осиёлик футболчи бор?",
    href: "https://www.sports.uz/news/view/eng-zori-husanov-angliyada-necha-nafar-osiyolik-futbolchi-bor-22-04-2026",
    img: "https://media.sports.uz/thumbnails/69e82f6e0b661_c915cffa_300x180.jpg",
    date: "22.04.2026 07:16",
  },
  {
    title: "Расман: Элдор Шомуродов янги клубга ўтди",
    href: "https://www.sports.uz/news/view/rasman-eldor-shomurodov-istanbul-bashakshexirga-toliq-transfer-qilindi-22-04-2026",
    img: "https://media.sports.uz/thumbnails/69e8c5e567598_eaa883fd_300x180.jpg",
    date: "22.04.2026 17:58",
  },
  {
    title: "Суперлига. Бугун 9-тур старт олади",
    href: "https://www.sports.uz/news/view/superliga-bugun-9-tur-start-oladi-22-04-2026",
    img: "https://media.sports.uz/thumbnails/69e7fc3d5d5aa_a798eb8e_300x180.jpg",
    date: "22.04.2026 03:37",
  },
];

export default function NewsSection() {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [copyDone, setCopyDone] = useState(false);

  const articleUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://sports.uz/news/view/sample";
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(sampleArticle.title);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: "Меҳмон",
        avatar: "М",
        avatarColor: "#7c3aed",
        text: newComment.trim(),
        date: new Date().toLocaleString("ru-RU", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        likes: 0,
      },
    ]);
    setNewComment("");
  }

  function handleLike(id: number) {
    if (likedIds.includes(id)) return;
    setLikedIds((prev) => [...prev, id]);
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c)),
    );
  }

  function handleCopyLink() {
    navigator.clipboard.writeText(articleUrl).then(() => {
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2000);
    });
  }

  return (
    <section className="news-section" id="news">
      <div className="section-container news-grid">
        {/* Main article */}
        <article className="news-article">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <a href="#hero">Бош саҳифа</a>
            <span>/</span>
            <a
              href={sampleArticle.categoryHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {sampleArticle.category}
            </a>
            <span>/</span>
            <span>Мақола</span>
          </nav>

          {/* Category + meta */}
          <div className="article-meta-top">
            <a
              href={sampleArticle.categoryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="article-cat-badge"
            >
              {sampleArticle.category}
            </a>
            <span className="article-date">📅 {sampleArticle.date}</span>
            <span className="article-views">
              👁 {sampleArticle.views.toLocaleString()}
            </span>
          </div>

          <h1 className="article-title">{sampleArticle.title}</h1>
          <p className="article-author">✍️ {sampleArticle.author}</p>

          {/* Featured image */}
          <div className="article-img-wrap">
            <Image
              src={sampleArticle.img}
              alt={sampleArticle.title}
              width={800}
              height={450}
              className="article-img"
              unoptimized
            />
          </div>

          {/* Body */}
          <div className="article-body">
            {sampleArticle.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="article-tags">
            {sampleArticle.tags.map((tag) => (
              <a
                key={tag}
                href={`https://www.sports.uz/search?q=${encodeURIComponent(tag)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="article-tag"
              >
                #{tag}
              </a>
            ))}
          </div>

          {/* ── Share buttons ── */}
          <div className="share-bar">
            <span className="share-label">Улашиш:</span>

            {/* Telegram */}
            <a
              href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn share-telegram"
            >
              <TelegramIcon />
              Telegram
            </a>

            {/* Facebook */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn share-facebook"
            >
              <FacebookIcon />
              Facebook
            </a>

            {/* Copy link */}
            <button onClick={handleCopyLink} className="share-btn share-copy">
              <CopyIcon />
              {copyDone ? "Нусхаланди!" : "Ҳаволани нусхалаш"}
            </button>
          </div>

          {/* ── Comments ── */}
          <div className="comments-section">
            <h3 className="comments-title">
              Изоҳлар
              <span className="comments-count">{comments.length}</span>
            </h3>

            {/* Comment form */}
            <form onSubmit={handleSubmit} className="comment-form">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Изоҳингизни ёзинг..."
                className="comment-textarea"
                rows={3}
              />
              <button type="submit" className="comment-submit">
                Изоҳ қолдириш
              </button>
            </form>

            {/* Comments list */}
            <div className="comments-list">
              {comments.map((c) => (
                <div key={c.id} className="comment-item">
                  <div
                    className="comment-avatar"
                    style={{ background: c.avatarColor }}
                  >
                    {c.avatar}
                  </div>
                  <div className="comment-body">
                    <div className="comment-header">
                      <span className="comment-user">{c.user}</span>
                      <span className="comment-date">{c.date}</span>
                    </div>
                    <p className="comment-text">{c.text}</p>
                    <button
                      onClick={() => handleLike(c.id)}
                      className={
                        "comment-like" +
                        (likedIds.includes(c.id) ? " liked" : "")
                      }
                    >
                      <HeartIcon />
                      {c.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Related news sidebar */}
        <aside className="news-related">
          <div className="related-header">Бошқа янгиликлар</div>
          {relatedNews.map((n, i) => (
            <a
              key={i}
              href={n.href}
              target="_blank"
              rel="noopener noreferrer"
              className="related-item"
            >
              <Image
                src={n.img}
                alt={n.title}
                width={90}
                height={60}
                className="related-img"
                unoptimized
              />
              <div>
                <p className="related-title">{n.title}</p>
                <span className="related-date">{n.date}</span>
              </div>
            </a>
          ))}
        </aside>
      </div>
    </section>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="share-icon">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.982l-2.966-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.964.577z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="share-icon">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.532-4.697 1.313 0 2.686.236 2.686.236v2.97H15.83c-1.49 0-1.955.93-1.955 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="share-icon"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="heart-icon">
      <path d="M12 21.593c-.53-.32-8.592-5.39-8.592-10.43C3.408 7.128 5.89 5 8.593 5c1.657 0 3.108.75 3.407 2 .3-1.25 1.75-2 3.407-2 2.703 0 5.185 2.128 5.185 6.163 0 5.04-8.062 10.11-8.592 10.43z" />
    </svg>
  );
}
