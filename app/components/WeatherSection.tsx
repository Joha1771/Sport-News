"use client";
import React, { useState } from "react";

const weekDays = [
  {
    day: "Чоршанба",
    date: "23 апр",
    icon: "⛅",
    high: 24,
    low: 12,
    desc: "Қисман булутли",
    wind: 14,
    humidity: 35,
  },
  {
    day: "Пайшанба",
    date: "24 апр",
    icon: "☀️",
    high: 26,
    low: 13,
    desc: "Очиқ",
    wind: 10,
    humidity: 28,
  },
  {
    day: "Жума",
    date: "25 апр",
    icon: "☀️",
    high: 28,
    low: 15,
    desc: "Очиқ",
    wind: 12,
    humidity: 25,
  },
  {
    day: "Шанба",
    date: "26 апр",
    icon: "🌤",
    high: 27,
    low: 14,
    desc: "Асосан очиқ",
    wind: 11,
    humidity: 30,
  },
  {
    day: "Якшанба",
    date: "27 апр",
    icon: "🌧",
    high: 19,
    low: 10,
    desc: "Ёмғир",
    wind: 20,
    humidity: 72,
  },
  {
    day: "Душанба",
    date: "28 апр",
    icon: "🌦",
    high: 21,
    low: 11,
    desc: "Ёмғир мумкин",
    wind: 16,
    humidity: 58,
  },
  {
    day: "Сешанба",
    date: "29 апр",
    icon: "☀️",
    high: 25,
    low: 13,
    desc: "Очиқ",
    wind: 10,
    humidity: 32,
  },
];

export default function WeatherSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = weekDays[selectedIndex];

  return (
    <section className="weather-section" id="weather">
      <div className="section-container">
        <div className="section-title-row">
          <span className="section-icon">🌤</span>
          <h2 className="section-title">Тошкент об-ҳавоси</h2>
          <span className="section-subtitle">Ҳафталик прогноз</span>
        </div>

        <div className="weather-card">
          {/* Selected day hero */}
          <div className="weather-today">
            <div className="weather-today-left">
              <div className="weather-today-icon">{selected.icon}</div>
              <div>
                <div className="weather-today-temp">{selected.high}°C</div>
                <div className="weather-today-desc">{selected.desc}</div>
                <div className="weather-today-city">📍 Тошкент, Ўзбекистон</div>
              </div>
            </div>
            <div className="weather-today-details">
              <div className="weather-detail-item">
                <span className="detail-label">💨 Шамол</span>
                <span className="detail-val">{selected.wind} км/с</span>
              </div>
              <div className="weather-detail-item">
                <span className="detail-label">💧 Намлик</span>
                <span className="detail-val">{selected.humidity}%</span>
              </div>
              <div className="weather-detail-item">
                <span className="detail-label">🌡 Мин/Макс</span>
                <span className="detail-val">
                  {selected.low}° / {selected.high}°
                </span>
              </div>
              <div className="weather-detail-item">
                <span className="detail-label">📅 Сана</span>
                <span className="detail-val">{selected.date}</span>
              </div>
            </div>
          </div>

          {/* Week forecast */}
          <div className="weather-week">
            {weekDays.map((d, i) => (
              <div
                key={d.day}
                onClick={() => setSelectedIndex(i)}
                className={
                  "weather-day" + (i === selectedIndex ? " today" : "")
                }
                style={{ cursor: "pointer" }}
              >
                <span className="wd-name">{i === 0 ? "Бугун" : d.day}</span>
                <span className="wd-date">{d.date}</span>
                <span className="wd-icon">{d.icon}</span>
                <span className="wd-desc">{d.desc}</span>
                <div className="wd-temps">
                  <span className="wd-high">{d.high}°</span>
                  <span className="wd-low">{d.low}°</span>
                </div>
                <div className="wd-bar-wrap">
                  <div
                    className="wd-bar"
                    style={{ width: `${Math.round((d.high / 35) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
