/**
 * Phase 1: One UI-Inspired Live Weather + Time Widget (Vanilla ES Module)
 * Uses Open-Meteo (no API key) with 10-minute refresh, localStorage caching,
 * WMO scene mapping, animated Canvas scenes, and ?weather= debug overrides.
 */

const CACHE_KEY = "nani_oneui_weather_cache_v1";
const REFRESH_MS = 10 * 60 * 1000;
const BENGALURU = { lat: 12.9716, lon: 77.5946, label: "Bengaluru, IN" };

const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function safeReadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function safeWriteCache(obj) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(obj));
  } catch (_) {
    /* storage unavailable */
  }
}

export function mapWmoWeather(code, isDay = 1) {
  const c = Number(code);
  const day = Number(isDay) !== 0;

  if (c === 0) {
    return {
      label: day ? "Clear Sky" : "Clear Night",
      scene: day ? "clear" : "night",
      icon: day ? "sun" : "moon"
    };
  }
  if (c === 1) {
    return {
      label: day ? "Mostly Clear" : "Mostly Clear Night",
      scene: day ? "clear" : "night",
      icon: day ? "sun" : "moon"
    };
  }
  if (c === 2) {
    return {
      label: "Partly Cloudy",
      scene: day ? "fog" : "night",
      icon: day ? "partly-cloudy" : "moon-cloud"
    };
  }
  if (c === 3) {
    return { label: "Overcast", scene: "fog", icon: "cloud" };
  }
  if (c === 45 || c === 48) {
    return { label: "Fog & Mist", scene: "fog", icon: "fog" };
  }
  if (c >= 51 && c <= 57) {
    return { label: "Light Drizzle", scene: "rain", icon: "rain" };
  }
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) {
    return { label: "Rain Showers", scene: "rain", icon: "rain" };
  }
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) {
    return { label: "Snowfall", scene: "snow", icon: "snow" };
  }
  if (c >= 95 && c <= 99) {
    return { label: "Thunderstorm", scene: "storm", icon: "storm" };
  }
  return {
    label: day ? "Fair" : "Clear Night",
    scene: day ? "clear" : "night",
    icon: day ? "sun" : "moon"
  };
}

function getWeatherSvg(kind, className = "weather-main-icon") {
  const icons = {
    sun: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="13" fill="#FBBF24"/>
      <g stroke="#FDE047" stroke-width="3.2" stroke-linecap="round">
        <line x1="32" y1="7" x2="32" y2="13"/><line x1="32" y1="51" x2="32" y2="57"/>
        <line x1="7" y1="32" x2="13" y2="32"/><line x1="51" y1="32" x2="57" y2="32"/>
        <line x1="14.3" y1="14.3" x2="18.6" y2="18.6"/><line x1="45.4" y1="45.4" x2="49.7" y2="49.7"/>
        <line x1="49.7" y1="14.3" x2="45.4" y2="18.6"/><line x1="18.6" y1="45.4" x2="14.3" y2="49.7"/>
      </g>
    </svg>`,
    moon: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M41.5 39.5A17 17 0 0 1 24.5 22.5c0-3.2.9-6.2 2.4-8.8A18 18 0 1 0 50.3 37.1c-2.6 1.5-5.6 2.4-8.8 2.4Z" fill="#E2E8F0"/>
      <circle cx="45" cy="18" r="2" fill="#FCA5A5"/><circle cx="51" cy="26" r="1.4" fill="#F8FAFC"/>
    </svg>`,
    "partly-cloudy": `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="10" fill="#FBBF24"/>
      <path d="M22 46h25a10 10 0 0 0 1.4-19.9A13 13 0 0 0 23.6 29 8.5 8.5 0 0 0 22 46Z" fill="#E2E8F0"/>
    </svg>`,
    "moon-cloud": `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M28 29a10 10 0 0 1-8.5-15.2A11 11 0 1 0 34 28.5c-1.8.3-3.9.5-6 .5Z" fill="#CBD5E1"/>
      <path d="M22 47h24a9.5 9.5 0 0 0 1.3-18.9A12 12 0 0 0 24.2 31 8 8 0 0 0 22 47Z" fill="#94A3B8"/>
    </svg>`,
    cloud: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 46h29a10.5 10.5 0 0 0 1.6-20.9A14 14 0 0 0 21.4 28 9.2 9.2 0 0 0 18 46Z" fill="#CBD5E1"/>
    </svg>`,
    fog: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 36h28a8.5 8.5 0 0 0 1.2-16.9A11.5 11.5 0 0 0 24.5 21 7.5 7.5 0 0 0 18 36Z" fill="#94A3B8"/>
      <g stroke="#CBD5E1" stroke-width="3" stroke-linecap="round">
        <line x1="14" y1="43" x2="50" y2="43"/><line x1="19" y1="50" x2="45" y2="50"/>
      </g>
    </svg>`,
    rain: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 37h28a9 9 0 0 0 1.3-17.9A12 12 0 0 0 24 21.5 8 8 0 0 0 18 37Z" fill="#CBD5E1"/>
      <g stroke="#38BDF8" stroke-width="3" stroke-linecap="round">
        <line x1="23" y1="43" x2="20" y2="53"/><line x1="33" y1="43" x2="30" y2="55"/><line x1="43" y1="43" x2="40" y2="53"/>
      </g>
    </svg>`,
    storm: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M17 36h29a9 9 0 0 0 1.3-17.9A12 12 0 0 0 24 20.5 8 8 0 0 0 17 36Z" fill="#94A3B8"/>
      <polygon points="34,36 25,49 32,49 29,59 41,45 34,45" fill="#FBBF24"/>
      <line x1="20" y1="43" x2="17" y2="51" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    snow: `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 36h28a9 9 0 0 0 1.3-17.9A12 12 0 0 0 24 20.5 8 8 0 0 0 18 36Z" fill="#E2E8F0"/>
      <g fill="#BAE6FD">
        <circle cx="23" cy="46" r="2.6"/><circle cx="33" cy="51" r="2.6"/><circle cx="43" cy="46" r="2.6"/>
        <circle cx="28" cy="56" r="2"/><circle cx="38" cy="56" r="2"/>
      </g>
    </svg>`
  };
  return icons[kind] || icons.sun;
}

function getDebugOverride() {
  try {
    const q = new URLSearchParams(window.location.search).get("weather");
    if (!q) return null;
    const key = q.toLowerCase().trim();
    const map = {
      rain: { code: 63, isDay: 1, label: "Rain Showers (Preview)", scene: "rain", icon: "rain" },
      snow: { code: 73, isDay: 1, label: "Snowfall (Preview)", scene: "snow", icon: "snow" },
      storm: { code: 95, isDay: 0, label: "Thunderstorm (Preview)", scene: "storm", icon: "storm" },
      clear: { code: 0, isDay: 1, label: "Clear Sky (Preview)", scene: "clear", icon: "sun" },
      night: { code: 0, isDay: 0, label: "Clear Night (Preview)", scene: "night", icon: "moon" },
      fog: { code: 45, isDay: 1, label: "Fog & Mist (Preview)", scene: "fog", icon: "fog" }
    };
    return map[key] || null;
  } catch (_) {
    return null;
  }
}

function createSceneRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx || REDUCED_MOTION) {
    return { setScene() {}, pause() {}, resume() {}, resize() {} };
  }

  let scene = "clear";
  let width = 1;
  let height = 1;
  let items = [];
  let shootingStar = null;
  let rafId = null;
  let paused = false;

  const seedItems = () => {
    items = [];
    if (scene === "rain" || scene === "storm") {
      const count = width < 520 ? 34 : 62;
      for (let i = 0; i < count; i++) {
        const layer = Math.random() > 0.5 ? 1 : 0.55;
        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: (10 + Math.random() * 12) * layer,
          vy: (6 + Math.random() * 4.5) * layer,
          vx: -1.4 * layer,
          alpha: 0.22 + layer * 0.28
        });
      }
    } else if (scene === "snow") {
      const count = width < 520 ? 28 : 48;
      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.2 + Math.random() * 2.4,
          vy: 0.55 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          sway: 0.4 + Math.random() * 0.7,
          alpha: 0.35 + Math.random() * 0.45
        });
      }
    } else if (scene === "night") {
      const count = width < 520 ? 30 : 54;
      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.78,
          r: 0.7 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.025
        });
      }
      shootingStar = null;
    } else if (scene === "fog" || scene === "clear") {
      const count = 14;
      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.15 - Math.random() * 0.2,
          alpha: 0.14 + Math.random() * 0.22
        });
      }
    }
  };

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedItems();
  };

  const frame = () => {
    if (paused) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);

    if (scene === "rain" || scene === "storm") {
      ctx.lineWidth = 1.15;
      for (const p of items) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > height) {
          p.y = -p.len;
          p.x = Math.random() * (width + 40);
        }
        ctx.strokeStyle = `rgba(186, 230, 253, ${p.alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 2, p.y + p.len);
        ctx.stroke();
      }
    } else if (scene === "snow") {
      for (const p of items) {
        p.phase += 0.02;
        p.y += p.vy;
        p.x += Math.sin(p.phase) * p.sway;
        if (p.y > height + 4) {
          p.y = -4;
          p.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(224, 242, 254, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (scene === "night") {
      for (const s of items) {
        s.phase += s.speed;
        const a = 0.2 + ((Math.sin(s.phase) + 1) / 2) * 0.72;
        ctx.fillStyle = `rgba(241, 245, 249, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!shootingStar && Math.random() < 0.004) {
        shootingStar = { x: width * (0.3 + Math.random() * 0.6), y: 12 + Math.random() * 40, vx: -7.5, vy: 3.2, life: 1 };
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.032;
        ctx.strokeStyle = `rgba(252, 165, 165, ${Math.max(0, shootingStar.life)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 4, shootingStar.y - shootingStar.vy * 4);
        ctx.stroke();
        if (shootingStar.life <= 0) shootingStar = null;
      }
    } else {
      for (const p of items) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4) {
          p.y = height + 4;
          p.x = Math.random() * width;
        }
        ctx.fillStyle = scene === "clear" ? `rgba(253, 224, 71, ${p.alpha})` : `rgba(203, 213, 225, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!paused && !rafId) frame();
  };

  return {
    setScene(next) {
      scene = next;
      seedItems();
      start();
    },
    pause() {
      paused = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resume() {
      paused = false;
      start();
    },
    resize
  };
}

function buildSparklineSvg(temps, colWidth) {
  if (!temps.length) return "";
  const totalWidth = temps.length * colWidth;
  const h = 44;
  const padY = 8;
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const span = Math.max(1, maxT - minT);

  const pts = temps.map((t, idx) => {
    const x = idx * colWidth + colWidth / 2;
    const y = h - padY - ((t - minT) / span) * (h - padY * 2);
    return { x, y };
  });

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  const areaD = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${h} L ${pts[0].x.toFixed(1)} ${h} Z`;
  const dots = pts
    .map(
      (pt, i) =>
        `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${i === 0 ? 3.4 : 2.3}" fill="${i === 0 ? "#FCA5A5" : "#EF4444"}" stroke="#0d1117" stroke-width="1.2"/>`
    )
    .join("");

  return `<svg class="weather-sparkline-svg" width="${totalWidth}" height="${h}" viewBox="0 0 ${totalWidth} ${h}" aria-hidden="true">
    <defs>
      <linearGradient id="oneuiSparkFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="${areaD}" fill="url(#oneuiSparkFill)"/>
    <path d="${d}" fill="none" stroke="#F87171" stroke-width="2.2" stroke-linecap="round"/>
    ${dots}
  </svg>`;
}

function buildOfflineFallbackData() {
  const now = new Date();
  const times = [];
  const temps = [];
  const codes = [];
  const rain = [];
  const isDays = [];
  for (let i = 0; i < 48; i++) {
    const d = new Date(now.getTime() + i * 3600000);
    const hr = d.getHours();
    times.push(d.toISOString().slice(0, 13) + ":00");
    temps.push(Math.round(23 + Math.sin(((hr - 8) / 24) * Math.PI * 2) * 4));
    codes.push(hr >= 6 && hr < 19 ? 1 : 0);
    rain.push(10);
    isDays.push(hr >= 6 && hr < 19 ? 1 : 0);
  }
  return {
    timezone: "Asia/Kolkata",
    current: {
      temperature_2m: temps[0],
      apparent_temperature: temps[0] + 1,
      weather_code: codes[0],
      is_day: isDays[0],
      precipitation_probability: 10
    },
    daily: {
      temperature_2m_max: [Math.max(...temps.slice(0, 24))],
      temperature_2m_min: [Math.min(...temps.slice(0, 24))]
    },
    hourly: {
      time: times,
      temperature_2m: temps,
      weather_code: codes,
      precipitation_probability: rain,
      is_day: isDays
    }
  };
}

export function initWeatherWidget(containerId = "oneui-weather-root") {
  const root = document.getElementById(containerId);
  if (!root) return;

  root.innerHTML = `
    <article class="oneui-weather is-loading" id="oneui-weather-card" data-scene="clear" aria-label="Live weather and time">
      <canvas class="weather-scene-canvas" id="weather-scene-canvas" aria-hidden="true"></canvas>
      <div class="weather-css-fx" aria-hidden="true">
        <div class="weather-sun-flare"></div>
        <div class="weather-fog-band band-1"></div>
        <div class="weather-fog-band band-2"></div>
        <div class="weather-lightning-flash"></div>
      </div>

      <div class="weather-skeleton" aria-hidden="true">
        <div class="w-skel w-skel-top"></div>
        <div class="w-skel w-skel-mid"></div>
        <div class="w-skel w-skel-strip"></div>
      </div>

      <div class="weather-inner weather-content-live">
        <div class="weather-top-bar">
          <div class="weather-loc-group">
            <span class="weather-loc-pin">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span id="weather-city-label">Bengaluru, IN</span>
            </span>
            <span class="weather-clock-pill" aria-live="off">
              <span class="pulse-dot" aria-hidden="true"></span>
              <time id="weather-live-clock" class="weather-clock-time">--:--:--</time>
              <span id="weather-live-date" class="weather-clock-date">---</span>
            </span>
          </div>

          <div class="weather-actions">
            <button type="button" id="weather-geo-btn" class="weather-btn" aria-pressed="false" title="Use your browser location">
              <span>My Weather</span>
            </button>
          </div>
        </div>

        <div class="weather-hero-row">
          <div class="weather-temp-cluster">
            <div id="weather-main-icon-slot"></div>
            <div id="weather-big-temp" class="weather-big-temp">--°</div>
            <div class="weather-cond-stack">
              <span id="weather-cond-label" class="weather-cond-label">Loading...</span>
              <span id="weather-hi-lo" class="weather-hi-lo">↑--° / ↓--° · Feels like --°</span>
            </div>
          </div>

          <div class="weather-right-meta">
            <span class="weather-chip">Rain <strong id="weather-precip-now">--%</strong></span>
            <span class="weather-chip" id="weather-status-chip">Open-Meteo Live</span>
          </div>
        </div>

        <div class="weather-hourly-section">
          <div class="weather-hourly-head">
            <span id="weather-hourly-heading" class="weather-hourly-title">12-Hour Forecast</span>
            <button type="button" id="weather-forecast-toggle" class="weather-btn" aria-expanded="false">
              48-hour forecast
            </button>
          </div>
          <div class="weather-hourly-scroll" tabindex="0" aria-label="Hourly weather forecast">
            <div class="weather-hourly-canvas-wrap" id="weather-hourly-wrap"></div>
          </div>
        </div>
      </div>
    </article>
  `;

  const card = document.getElementById("oneui-weather-card");
  const canvas = document.getElementById("weather-scene-canvas");
  const cityEl = document.getElementById("weather-city-label");
  const clockEl = document.getElementById("weather-live-clock");
  const dateEl = document.getElementById("weather-live-date");
  const iconSlot = document.getElementById("weather-main-icon-slot");
  const tempEl = document.getElementById("weather-big-temp");
  const condEl = document.getElementById("weather-cond-label");
  const hiLoEl = document.getElementById("weather-hi-lo");
  const precipEl = document.getElementById("weather-precip-now");
  const statusChip = document.getElementById("weather-status-chip");
  const hourlyHeading = document.getElementById("weather-hourly-heading");
  const forecastBtn = document.getElementById("weather-forecast-toggle");
  const hourlyWrap = document.getElementById("weather-hourly-wrap");
  const geoBtn = document.getElementById("weather-geo-btn");

  const sceneRenderer = createSceneRenderer(canvas);
  const debugOverride = getDebugOverride();

  let activeLocation = { ...BENGALURU };
  let activeTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  let expanded48h = false;
  let lastPayload = null;
  let isOffScreen = false;

  const updateClock = () => {
    const now = new Date();
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: activeTimeZone
      }).format(now);
      dateEl.textContent = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: activeTimeZone
      }).format(now);
    } catch (_) {
      clockEl.textContent = now.toLocaleTimeString();
      dateEl.textContent = now.toDateString();
    }
  };

  updateClock();
  setInterval(updateClock, 1000);

  const renderHourly = (payload) => {
    if (!payload || !payload.hourly || !Array.isArray(payload.hourly.time)) return;
    const { time, temperature_2m, weather_code, precipitation_probability, is_day } = payload.hourly;
    const nowMs = Date.now();
    let startIdx = time.findIndex((t) => new Date(t).getTime() >= nowMs - 3600000);
    if (startIdx < 0) startIdx = 0;

    const count = expanded48h ? 48 : 12;
    const sliceEnd = Math.min(time.length, startIdx + count);
    const items = [];
    for (let i = startIdx; i < sliceEnd; i++) {
      const hrStr = String(time[i]).slice(11, 16) || "00:00";
      const mapped = mapWmoWeather(weather_code[i], is_day ? is_day[i] : 1);
      items.push({
        label: i === startIdx ? "Now" : hrStr,
        temp: Math.round(Number(temperature_2m[i]) || 0),
        rain: Math.round(Number(precipitation_probability && precipitation_probability[i]) || 0),
        icon: mapped.icon,
        isNow: i === startIdx
      });
    }

    const colW = window.innerWidth <= 640 ? 58 : 66;
    const sparkSvg = buildSparklineSvg(
      items.map((x) => x.temp),
      colW
    );

    const colsHtml = items
      .map(
        (h) => `
        <div class="weather-hour-col ${h.isNow ? "is-now" : ""}">
          <span class="weather-hour-time">${h.label}</span>
          ${getWeatherSvg(h.icon, "weather-hour-icon")}
          <span class="weather-hour-temp">${h.temp}°</span>
          <span class="weather-hour-rain">${h.rain}%</span>
        </div>`
      )
      .join("");

    hourlyWrap.innerHTML = `<div class="weather-hourly-track">${colsHtml}</div>${sparkSvg}`;
    hourlyHeading.textContent = expanded48h ? "48-Hour Forecast" : "12-Hour Forecast";
    forecastBtn.textContent = expanded48h ? "12-hour forecast" : "48-hour forecast";
    forecastBtn.setAttribute("aria-expanded", String(expanded48h));
  };

  const renderWeather = (payload, statusText) => {
    lastPayload = payload;
    const cur = payload.current || {};
    const daily = payload.daily || {};

    const mapped = debugOverride || mapWmoWeather(cur.weather_code, cur.is_day);
    const temp = Math.round(Number(cur.temperature_2m) || 24);
    const feels = Math.round(Number(cur.apparent_temperature) || temp);
    const hi = Math.round(Number(daily.temperature_2m_max && daily.temperature_2m_max[0]) || temp + 3);
    const lo = Math.round(Number(daily.temperature_2m_min && daily.temperature_2m_min[0]) || temp - 4);
    const rainNow = Math.round(Number(cur.precipitation_probability) || 0);

    cityEl.textContent = activeLocation.label;
    iconSlot.innerHTML = getWeatherSvg(mapped.icon, "weather-main-icon");
    tempEl.textContent = `${temp}°`;
    condEl.textContent = mapped.label;
    hiLoEl.textContent = `↑${hi}° / ↓${lo}° · Feels like ${feels}°`;
    precipEl.textContent = `${rainNow}%`;
    statusChip.textContent = statusText;

    card.setAttribute("data-scene", mapped.scene);
    card.classList.remove("is-loading");
    sceneRenderer.resize();
    sceneRenderer.setScene(mapped.scene);
    if (isOffScreen || document.hidden) sceneRenderer.pause();

    renderHourly(payload);
  };

  const loadForecast = async () => {
    const cached = safeReadCache();
    if (
      cached &&
      cached.data &&
      cached.location &&
      cached.location.label === activeLocation.label &&
      Date.now() - cached.savedAt < REFRESH_MS
    ) {
      renderWeather(cached.data, "Cached · Live");
    }

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${activeLocation.lat}&longitude=${activeLocation.lon}` +
      `&current=temperature_2m,apparent_temperature,weather_code,is_day,precipitation_probability` +
      `&hourly=temperature_2m,weather_code,precipitation_probability,is_day` +
      `&daily=temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`;

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;

    try {
      const res = await fetch(url, { cache: "no-store", signal: controller ? controller.signal : undefined });
      if (timer) clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      safeWriteCache({ savedAt: Date.now(), location: activeLocation, data });
      renderWeather(data, debugOverride ? `Scene: ${debugOverride.scene}` : "Open-Meteo Live");
    } catch (_) {
      if (timer) clearTimeout(timer);
      if (cached && cached.data) {
        renderWeather(cached.data, "Cached Offline");
      } else {
        try {
          const fbRes = await fetch("data/fallback-metrics.json");
          if (fbRes.ok) {
            const fbJson = await fbRes.json();
            const merged = buildOfflineFallbackData();
            if (fbJson.weather && fbJson.weather.current) {
              merged.current = { ...merged.current, ...fbJson.weather.current };
            }
            if (fbJson.weather && fbJson.weather.daily) {
              merged.daily = { ...merged.daily, ...fbJson.weather.daily };
            }
            renderWeather(merged, "Static Snapshot");
            return;
          }
        } catch (__) {
          /* fall through to synthesized snapshot */
        }
        renderWeather(buildOfflineFallbackData(), "Offline Snapshot");
      }
    }
  };

  const reverseGeocode = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) return "Your Location";
      const info = await res.json();
      const addr = info && info.address;
      const city = addr && (addr.city || addr.town || addr.village || addr.state_district || addr.state);
      const cc = addr && addr.country_code ? addr.country_code.toUpperCase() : "";
      return city ? (cc ? `${city}, ${cc}` : city) : "Your Location";
    } catch (_) {
      return "Your Location";
    }
  };

  forecastBtn.addEventListener("click", () => {
    expanded48h = !expanded48h;
    if (lastPayload) renderHourly(lastPayload);
  });

  let usingGeo = false;
  geoBtn.addEventListener("click", () => {
    if (usingGeo) {
      usingGeo = false;
      activeLocation = { ...BENGALURU };
      geoBtn.setAttribute("aria-pressed", "false");
      geoBtn.textContent = "My Weather";
      loadForecast();
      return;
    }

    if (!navigator.geolocation) {
      statusChip.textContent = "Geolocation unsupported";
      return;
    }

    geoBtn.disabled = true;
    geoBtn.textContent = "Locating...";
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        geoBtn.disabled = false;
        usingGeo = true;
        const lat = Number(pos.coords.latitude.toFixed(3));
        const lon = Number(pos.coords.longitude.toFixed(3));
        const label = await reverseGeocode(lat, lon);
        activeLocation = { lat, lon, label };
        geoBtn.setAttribute("aria-pressed", "true");
        geoBtn.textContent = "Bengaluru";
        loadForecast();
      },
      () => {
        geoBtn.disabled = false;
        geoBtn.textContent = "My Weather";
        statusChip.textContent = "Bengaluru Default";
      },
      { timeout: 6500, maximumAge: 300000 }
    );
  });

  /* Pause animations off-screen or when tab is hidden */
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isOffScreen = !entries[0].isIntersecting;
        card.classList.toggle("is-paused", isOffScreen || document.hidden);
        if (isOffScreen || document.hidden) sceneRenderer.pause();
        else sceneRenderer.resume();
      },
      { threshold: 0.05 }
    );
    obs.observe(card);
  }

  document.addEventListener("visibilitychange", () => {
    const shouldPause = document.hidden || isOffScreen;
    card.classList.toggle("is-paused", shouldPause);
    if (shouldPause) sceneRenderer.pause();
    else sceneRenderer.resume();
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      sceneRenderer.resize();
      if (lastPayload) renderHourly(lastPayload);
    }, 160);
  });

  loadForecast();
  setInterval(loadForecast, REFRESH_MS);
}
