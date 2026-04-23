import React from "react";

const fideRatings = [
  {
    rank: 1,
    name: "Magnus Carlsen",
    country: "🇳🇴",
    rating: 2838,
    title: "GM",
    born: 1990,
    change: +0,
  },
  {
    rank: 2,
    name: "Fabiano Caruana",
    country: "🇺🇸",
    rating: 2822,
    title: "GM",
    born: 1992,
    change: +2,
  },
  {
    rank: 3,
    name: "Hikaru Nakamura",
    country: "🇺🇸",
    rating: 2802,
    title: "GM",
    born: 1987,
    change: -1,
  },
  {
    rank: 4,
    name: "Arjun Erigaisi",
    country: "🇮🇳",
    rating: 2798,
    title: "GM",
    born: 2003,
    change: +4,
  },
  {
    rank: 5,
    name: "Gukesh Dommaraju",
    country: "🇮🇳",
    rating: 2794,
    title: "GM",
    born: 2006,
    change: +2,
  },
  {
    rank: 6,
    name: "Ian Nepomniachtchi",
    country: "🇷🇺",
    rating: 2783,
    title: "GM",
    born: 1990,
    change: -2,
  },
  {
    rank: 7,
    name: "Ding Liren",
    country: "🇨🇳",
    rating: 2762,
    title: "GM",
    born: 1992,
    change: -1,
  },
  {
    rank: 8,
    name: "Wei Yi",
    country: "🇨🇳",
    rating: 2758,
    title: "GM",
    born: 1999,
    change: +1,
  },
  {
    rank: 9,
    name: "Nodirbek Abdusattorov",
    country: "🇺🇿",
    rating: 2757,
    title: "GM",
    born: 2004,
    change: +3,
  },
  {
    rank: 10,
    name: "Alireza Firouzja",
    country: "🇫🇷",
    rating: 2753,
    title: "GM",
    born: 2003,
    change: -1,
  },
  {
    rank: 11,
    name: "Vincent Keymer",
    country: "🇩🇪",
    rating: 2748,
    title: "GM",
    born: 2004,
    change: +0,
  },
  {
    rank: 12,
    name: "Viswanathan Anand",
    country: "🇮🇳",
    rating: 2742,
    title: "GM",
    born: 1969,
    change: +0,
  },
  {
    rank: 13,
    name: "Levon Aronian",
    country: "🇺🇸",
    rating: 2738,
    title: "GM",
    born: 1982,
    change: -2,
  },
  {
    rank: 14,
    name: "Nodirbek Yakubboev",
    country: "🇺🇿",
    rating: 2729,
    title: "GM",
    born: 2002,
    change: +1,
  },
  {
    rank: 15,
    name: "Sergey Karjakin",
    country: "🇷🇺",
    rating: 2726,
    title: "GM",
    born: 1990,
    change: -1,
  },
];

export default function FideRatings() {
  return (
    <section className="fide-section" id="fide">
      <div className="section-container">
        <div className="section-title-row">
          <span className="section-icon">♟</span>
          <h2 className="section-title">FIDE Шахмат Рейтинги</h2>
          <span className="section-subtitle">
            Апрель 2026 — Дунё рейтинги (классик)
          </span>
        </div>

        <div className="fide-card">
          {/* Uzbek highlight banner */}
          <div className="fide-uz-banner">
            <span>🇺🇿 Ўзбекистон шахматчилари дунё элитасида!</span>
          </div>

          <div className="fide-table-wrap">
            <table className="fide-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Исм</th>
                  <th>Мамлакат</th>
                  <th>Унвон</th>
                  <th>Рейтинг</th>
                  <th>Ўзгариш</th>
                </tr>
              </thead>
              <tbody>
                {fideRatings.map((p) => (
                  <tr
                    key={p.rank}
                    className={
                      p.country === "🇺🇿"
                        ? "fide-row fide-row-uz"
                        : p.rank <= 3
                          ? "fide-row fide-row-top"
                          : "fide-row"
                    }
                  >
                    <td className="fide-rank">
                      {p.rank === 1
                        ? "🥇"
                        : p.rank === 2
                          ? "🥈"
                          : p.rank === 3
                            ? "🥉"
                            : p.rank}
                    </td>
                    <td className="fide-name">{p.name}</td>
                    <td className="fide-country">{p.country}</td>
                    <td>
                      <span className="fide-title-badge">{p.title}</span>
                    </td>
                    <td className="fide-rating">{p.rating}</td>
                    <td className="fide-change">
                      {p.change === 0 ? (
                        <span className="change-neutral">—</span>
                      ) : p.change > 0 ? (
                        <span className="change-up">▲ {p.change}</span>
                      ) : (
                        <span className="change-down">
                          ▼ {Math.abs(p.change)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="fide-footer">
            <span>
              Манба:{" "}
              <a
                href="https://ratings.fide.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)" }}
              >
                ratings.fide.com
              </a>{" "}
              · Стандарт рейтинг · 2026 йил 1 апрель
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
