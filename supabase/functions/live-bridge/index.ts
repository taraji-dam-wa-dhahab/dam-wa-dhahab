// Pure conversion logic for the Dam wa Dhahab live-score bridge.
// No secrets, no network: unit-tested locally with fixture payloads.
// Provider shapes follow SportsAPI Pro V2 docs (football + handball):
//   GET https://api.sportsapipro.com/v2/{sport}/schedule/{date}
//   GET https://api.sportsapipro.com/v2/{sport}/match/{id}
//   GET https://api.sportsapipro.com/v2/{sport}/match/{id}/incidents
// Event: { id, homeTeam:{id,name}|string, awayTeam, homeScore:{current}|number,
//          awayScore, status:{code,description,type}|string, startTimestamp,
//          time:{currentPeriodStartTimestamp, initial, max} }
// Incidents: { id?, incidentType, incidentClass, isHome, time, addedTime?,
//              player:{name}, playerIn/playerOut, homeScore, awayScore }
// Output shape is EXACTLY what index.html consumes from Supabase votes
// category live:<matchId> (see LIVE_CFG / liveDefaultState there).

type Branch = "football" | "handball" | "volleyball";

interface FixtureCfg {
  branch: Branch;
  sport: string;
  category: string; // votes category, must match LIVE_CFG id in index.html
  homeLabel: string;
  awayLabel: string;
  taraji: "home" | "away";
  date: string; // Tunis match day
  windowStartUtc: string; // ISO, polling window opens
  windowEndUtc: string; // ISO, polling window closes
  kickoffUtc: string;
  tarajiTeamId?: number; // known provider team id, football only
  homeNeedles: string[];
  awayNeedles: string[];
  clockCapSec: number;
}

const FIXTURES: FixtureCfg[] = [
  {
    branch: "volleyball",
    sport: "volleyball",
    category: "live:volleyball-women-next",
    homeLabel: "كبريات الترجي الرياضي التونسي",
    awayLabel: "كبريات نادي بومهل البساتين",
    taraji: "home",
    date: "2026-12-19",
    // 16:00 Tunis = 15:00 UTC. Poll 15:45-18:30 Tunis. Salle des Pepinieres.
    kickoffUtc: "2026-12-19T15:00:00Z",
    windowStartUtc: "2026-12-19T14:45:00Z",
    windowEndUtc: "2026-12-19T17:30:00Z",
    homeNeedles: ["esperance", "taraji"],
    awayNeedles: ["boumhel", "boumhal", "bessatine", "bassatine"],
    clockCapSec: 240 * 60,
  },
  {
    branch: "volleyball",
    sport: "volleyball",
    category: "live:volleyball-next",
    homeLabel: "رجال فتح حمام الأغزاز للكرة الطائرة",
    awayLabel: "رجال الترجي الرياضي التونسي",
    taraji: "away",
    date: "2026-12-19",
    // 16:00 Tunis = 15:00 UTC. Poll 15:45-18:30 Tunis. Salle Habib Ben Hammouda.
    kickoffUtc: "2026-12-19T15:00:00Z",
    windowStartUtc: "2026-12-19T14:45:00Z",
    windowEndUtc: "2026-12-19T17:30:00Z",
    homeNeedles: ["hammam", "ghezaz", "ghezez", "fath"],
    awayNeedles: ["esperance", "taraji"],
    clockCapSec: 240 * 60,
  },
  {
    branch: "handball",
    sport: "handball",
    category: "live:handball-2026-12-18-jemmal",
    homeLabel: "نادي كرة اليد بجمال",
    awayLabel: "الترجي",
    taraji: "away",
    date: "2026-12-18",
    // 17:00 Tunis = 16:00 UTC. Poll 16:45-19:15 Tunis.
    kickoffUtc: "2026-12-18T17:00:00Z",
    windowStartUtc: "2026-12-18T16:45:00Z",
    windowEndUtc: "2026-12-18T19:30:00Z",
    homeNeedles: ["jemmal", "jamel", "jammel"],
    awayNeedles: ["esperance", "taraji", "tunis"],
    clockCapSec: 75 * 60,
  },
  {
    branch: "football",
    sport: "football",
    category: "live:football-2026-12-18-petro",
    homeLabel: "الترجي",
    awayLabel: "بيترو أتلتيكو",
    taraji: "home",
    date: "2026-12-18",
    // 20:00 Tunis = 19:00 UTC. Poll 19:45-22:45 Tunis.
    kickoffUtc: "2026-12-18T19:00:00Z",
    windowStartUtc: "2026-12-18T18:45:00Z",
    windowEndUtc: "2026-12-18T21:45:00Z",
    tarajiTeamId: 59628,
    homeNeedles: ["esperance", "taraji"],
    awayNeedles: ["petro", "atletico"],
    clockCapSec: 110 * 60,
  },
];

interface LiveEvent {
  id: string;
  type: string;
  text: string;
  ts: number;
  minute: number;
}

interface LiveState {
  status: "before" | "live" | "halftime" | "finished";
  period: number;
  running: boolean;
  startedAt: number | null;
  elapsedBase: number;
  scoreHome: number;
  scoreAway: number;
  setsHome: number;
  setsAway: number;
  pointsHome: number;
  pointsAway: number;
  events: LiveEvent[];
  firstGoalMinute: number | null;
  source: string;
  updatedAt: number;
  providerMatchId?: number | string;
}

function defaultState(now: number): LiveState {
  return {
    status: "before", period: 1, running: false, startedAt: null,
    elapsedBase: 0, scoreHome: 0, scoreAway: 0,
    setsHome: 0, setsAway: 0, pointsHome: 0, pointsAway: 0,
    events: [], firstGoalMinute: null, source: "bridge", updatedAt: now,
  };
}

// Poll only inside a fixture window, and only every 3rd minute, so the
// free 100 requests/day quota survives a double matchday:
// handball ~30 polls + football ~40 polls + 2 discoveries + a handful
// of incident fetches on score changes stays well under 100.
function activeFixtures(now: Date): FixtureCfg[] {
  const t = now.getTime();
  return FIXTURES.filter((f) =>
    t >= Date.parse(f.windowStartUtc) && t <= Date.parse(f.windowEndUtc)
  );
}
function isPollMinute(now: Date): boolean {
  return now.getUTCMinutes() % 3 === 0;
}

function teamName(team: unknown): string {
  if (typeof team === "string") return team;
  if (team && typeof team === "object") {
    const t = team as Record<string, unknown>;
    return String(t.name ?? "");
  }
  return "";
}
function teamId(team: unknown): number | null {
  if (team && typeof team === "object") {
    const id = Number((team as Record<string, unknown>).id);
    return Number.isFinite(id) ? id : null;
  }
  return null;
}
function norm(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function matchesNeedles(name: string, needles: string[]): boolean {
  const n = norm(name);
  return needles.some((x) => n.includes(x));
}

// Find our fixture inside a schedule payload ({events:[...]} or nested).
function findFixtureEvent(
  payload: unknown,
  cfg: FixtureCfg,
): Record<string, unknown> | null {
  const events = collectEvents(payload);
  for (const ev of events) {
    const home = teamName(ev.homeTeam), away = teamName(ev.awayTeam);
    const homeId = teamId(ev.homeTeam) ?? numOrNull(ev.homeTeamId);
    const awayId = teamId(ev.awayTeam) ?? numOrNull(ev.awayTeamId);
    const tarajiIdOk = !cfg.tarajiTeamId ||
      (cfg.taraji === "home" ? homeId : awayId) === cfg.tarajiTeamId ||
      (homeId === null && awayId === null);
    if (
      tarajiIdOk &&
      matchesNeedles(home, cfg.homeNeedles) &&
      matchesNeedles(away, cfg.awayNeedles)
    ) return ev;
  }
  return null;
}
function numOrNull(v: unknown): number | null {
  const n = Number(v);
  return v !== undefined && v !== null && Number.isFinite(n) ? n : null;
}
function collectEvents(payload: unknown): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  const seen = new Set<unknown>();
  const walk = (v: unknown) => {
    if (!v || typeof v !== "object" || seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) { v.forEach(walk); return; }
    const o = v as Record<string, unknown>;
    if (o.homeTeam !== undefined && o.awayTeam !== undefined && o.id !== undefined) {
      out.push(o);
    }
    Object.values(o).forEach(walk);
  };
  walk(payload);
  return out;
}

function scoreOf(v: unknown): number {
  if (typeof v === "number") return v;
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    const n = Number(o.current ?? o.display ?? 0);
    return Number.isFinite(n) ? n : 0;
  }
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

interface Phase { status: LiveState["status"]; period: number; running: boolean }
function phaseOf(ev: Record<string, unknown>, cfg: FixtureCfg): Phase {
  const st = ev.status;
  let code: number | null = null;
  let type = "";
  let desc = "";
  if (st && typeof st === "object") {
    const o = st as Record<string, unknown>;
    code = numOrNull(o.code);
    type = String(o.type ?? "").toLowerCase();
    desc = String(o.description ?? "").toLowerCase();
  } else if (typeof st === "string") {
    desc = st.toLowerCase();
  }
  code = code ?? numOrNull(ev.statusCode); if (cfg.branch !== "volleyball" && type !== "finished" && scoreOf(ev.homeScore) + scoreOf(ev.awayScore) > 0 && !/half|break|pause|finished|ended/.test(desc)) return { status: "live", period: 2, running: true };
  if (cfg.branch === "volleyball") {
    // V2 volleyball codes: 11-15 = sets 1-5, 31 = set break, 100 ended.
    // homeScore.current = sets won, period1..period5 = points per set.
    const sets = scoreOf(ev.homeScore) + scoreOf(ev.awayScore);
    if (type === "finished" || code === 100 || /ended|finished/.test(desc)) {
      return { status: "finished", period: Math.max(1, Math.min(5, sets)), running: false };
    }
    if (code !== null && code >= 11 && code <= 15) {
      return { status: "live", period: code - 10, running: true };
    }
    const setDesc = desc.match(/([1-5])(?:st|nd|rd|th) set/);
    if (setDesc) return { status: "live", period: Number(setDesc[1]), running: true };
    if (code === 31 || /set break|break/.test(desc)) {
      return { status: "halftime", period: Math.min(5, sets + 1), running: false };
    }
    if (type === "inprogress" || /live/.test(desc)) {
      return { status: "live", period: Math.min(5, sets + 1), running: true };
    }
    return { status: "before", period: 1, running: false };
  }
  // V2 codes (football + handball docs): 0 not started, 6 1st half,
  // 7 2nd half, 31 halftime, 40 overtime, 100 ended.
  if (type === "finished" || code === 100 || /ended|finished|full ?time/.test(desc)) {
    return { status: "finished", period: 2, running: false };
  }
  if (code === 31 || /half ?time|break/.test(desc)) {
    return { status: "halftime", period: 1, running: false };
  }
  if (code === 7 || /2nd half|second half/.test(desc)) {
    return { status: "live", period: 2, running: true };
  }
  if (code === 40 || /overtime|extra/.test(desc)) {
    return { status: "live", period: 3, running: true };
  }
  if (type === "inprogress" || code === 6 || code === 20 || /1st half|first half|live/.test(desc)) {
    return { status: "live", period: 1, running: true };
  }
  if (scoreOf(ev.homeScore) + scoreOf(ev.awayScore) > 0) return { status: "live", period: 2, running: true }; void cfg;
  return { status: "before", period: 1, running: false };
}

// Clock anchor the board can tick locally every second:
// elapsed = elapsedBase + (now - startedAt) while running.
function clockOf(
  ev: Record<string, unknown>,
  cfg: FixtureCfg,
  phase: Phase,
  prev: LiveState | null,
  now: number,
): { startedAt: number | null; elapsedBase: number } {
  if (cfg.branch === "volleyball") {
    if (phase.status === "before") return { startedAt: null, elapsedBase: 0 };
    if (phase.status === "live") {
      if (prev?.running && prev.startedAt) {
        return { startedAt: prev.startedAt, elapsedBase: prev.elapsedBase };
      }
      const startTs = numOrNull(ev.startTimestamp);
      return { startedAt: startTs ? startTs * 1000 : now, elapsedBase: 0 };
    }
    // set break / finished: freeze elapsed where it was
    return { startedAt: null, elapsedBase: Math.min(prev ? elapsedOf(prev, now) : 0, cfg.clockCapSec) };
  }
  const halfSec = cfg.branch === "handball" ? 30 * 60 : 45 * 60;
  if (phase.status === "before") return { startedAt: null, elapsedBase: 0 };
  if (phase.status === "halftime") {
    return { startedAt: null, elapsedBase: halfSec };
  }
  if (phase.status === "finished") {
    const prevElapsed = prev ? elapsedOf(prev, now) : 0;
    return { startedAt: null, elapsedBase: Math.min(Math.max(prevElapsed, halfSec * 2), cfg.clockCapSec) };
  }
  const time = (ev.time && typeof ev.time === "object")
    ? ev.time as Record<string, unknown> : null;
  const periodStart = time ? numOrNull(time.currentPeriodStartTimestamp) : null;
  const initial = time ? numOrNull(time.initial) : null;
  if (periodStart) {
    return {
      startedAt: periodStart * 1000,
      elapsedBase: initial ?? (phase.period >= 2 ? halfSec : 0),
    };
  }
  // No provider clock: keep the previous anchor if the period is the
  // same, else anchor at kickoff (period 1) or now minus half (period 2
  // first sighting is approximate; next provider clock corrects it).
  if (prev && prev.running && prev.startedAt && prev.period === phase.period) {
    return { startedAt: prev.startedAt, elapsedBase: prev.elapsedBase };
  }
  const startTs = numOrNull(ev.startTimestamp);
  if (phase.period === 1 && startTs) {
    return { startedAt: startTs * 1000, elapsedBase: 0 };
  }
  return { startedAt: now, elapsedBase: phase.period >= 2 ? halfSec : 0 };
}
function elapsedOf(st: LiveState, now: number): number {
  let e = st.elapsedBase || 0;
  if (st.running && st.startedAt) e += Math.floor((now - st.startedAt) / 1000);
  return Math.max(0, e);
}

function scoreText(cfg: FixtureCfg, home: number, away: number): string {
  return `${cfg.homeLabel} ${home}–${away} ${cfg.awayLabel}`;
}

function incidentEvents(
  incidents: unknown,
  cfg: FixtureCfg,
  now: number,
): LiveEvent[] {
  const list = Array.isArray(incidents)
    ? incidents
    : (incidents && typeof incidents === "object"
      ? ((incidents as Record<string, unknown>).incidents ??
        (incidents as Record<string, unknown>).data ?? [])
      : []);
  if (!Array.isArray(list)) return [];
  const out: LiveEvent[] = [];
  for (const raw of list) {
    if (!raw || typeof raw !== "object") continue;
    const inc = raw as Record<string, unknown>;
    const kind = String(inc.incidentType ?? inc.type ?? "").toLowerCase();
    const cls = String(inc.incidentClass ?? inc.incidentSubType ?? "").toLowerCase();
    const minute = Math.max(1, Math.floor(Number(inc.time ?? inc.minute ?? 1)) || 1);
    const isHome = inc.isHome === true || inc.belong === 1;
    const isAway = inc.isHome === false || inc.belong === 2;
    const player = playerName(inc.player);
    const id = "inc:" + String(
      inc.id ?? `${kind}:${minute}:${isHome ? "h" : isAway ? "a" : "n"}:${player}`,
    );
    const tarajiSide = cfg.taraji === "home" ? isHome : isAway;
    if (kind === "goal" || kind === "3" || kind === "5" || kind === "8") {
      const own = cls.includes("own") || kind === "8";
      const forTaraji = own ? !tarajiSide : tarajiSide;
      const hs = numOrNull(inc.homeScore), as = numOrNull(inc.awayScore);
      const score = hs !== null && as !== null ? ` · ${scoreText(cfg, hs, as)}` : "";
      out.push({
        id, minute, ts: now,
        type: forTaraji ? "goal-taraji" : "goal-opp",
        text: (forTaraji
          ? (cfg.branch === "football" ? "⚽ GOOOALLL هدف للترجي" : "🤾 هدف للترجي")
          : (cfg.branch === "football" ? "⚽ هدف للمنافس" : "🤾 هدف للمنافس")) +
          (player ? ` — ${player}` : "") + ` في الدقيقة ${minute}${score}`,
      });
    } else if (kind === "card" || kind === "1" || kind === "2") {
      const red = cls.includes("red") || kind === "2";
      out.push({
        id, minute, ts: now, type: red ? "red" : "yellow",
        text: `${red ? "🟥" : "🟨"} ${red ? (cfg.branch === "handball" ? "إيقاف" : "طرد") : "إنذار"} في الدقيقة ${minute}` +
          (player ? ` للاعب ${player}` : ""),
      });
    } else if (kind === "substitution" || kind === "4") {
      const pin = playerName(inc.playerIn), pout = playerName(inc.playerOut);
      const who = pin && pout ? `${pin} مكان ${pout}` : (player || pin || pout);
      out.push({
        id, minute, ts: now, type: "sub",
        text: `🔁 تغيير في الدقيقة ${minute}` + (who ? ` — ${who}` : ""),
      });
    }
    // period / injuryTime / varDecision markers are reflected through
    // status + clock instead of cluttering the event list.
  }
  return out;
}
function playerName(p: unknown): string {
  if (typeof p === "string") return p;
  if (p && typeof p === "object") return String((p as Record<string, unknown>).name ?? "");
  return "";
}

// Merge provider snapshot into previous state. Guarantees:
// - score never goes backwards (provider corrections cannot rewind us)
// - events are deduplicated by id and never removed
// - firstGoalMinute is set once, from the earliest football goal
function mergeState(
  cfg: FixtureCfg,
  prev: LiveState | null,
  ev: Record<string, unknown>,
  incidents: unknown,
  now: number,
): LiveState {
  const phase = phaseOf(ev, cfg);
  const clock = clockOf(ev, cfg, phase, prev, now);
  const home = Math.max(scoreOf(ev.homeScore), prev?.scoreHome ?? 0);
  const away = Math.max(scoreOf(ev.awayScore), prev?.scoreAway ?? 0);
  // Volleyball: current = sets won; periodN = points in set N.
  const periodPoints = (score: unknown, period: number): number => {
    if (score && typeof score === "object") {
      const n = Number((score as Record<string, unknown>)[`period${period}`]);
      return Number.isFinite(n) ? n : 0;
    }
    return 0;
  };
  let setsHome = 0, setsAway = 0, pointsHome = 0, pointsAway = 0;
  if (cfg.branch === "volleyball") {
    setsHome = home; setsAway = away;
    pointsHome = periodPoints(ev.homeScore, phase.period);
    pointsAway = periodPoints(ev.awayScore, phase.period);
    if (prev && prev.period === phase.period && phase.status === "live") {
      pointsHome = Math.max(pointsHome, prev.pointsHome);
      pointsAway = Math.max(pointsAway, prev.pointsAway);
    }
  }

  const byId = new Map<string, LiveEvent>();
  for (const e of prev?.events ?? []) byId.set(e.id, e);
  const minuteNow = Math.floor(Math.min(elapsedOf(
    { ...defaultState(now), ...clock, running: phase.running }, now,
  ), cfg.clockCapSec) / 60) + 1;

  const addSynthetic = (id: string, type: string, text: string) => {
    if (!byId.has(id)) byId.set(id, { id, type, text, ts: now, minute: minuteNow });
  };
  if (phase.status === "live" && (!prev || prev.status === "before")) {
    addSynthetic("syn:start", "start",
      `▶️ انطلقت المباراة: ${cfg.homeLabel} × ${cfg.awayLabel}`);
  }
  if (phase.status === "halftime") {
    addSynthetic(cfg.branch === "volleyball" ? `syn:setbreak:${setsHome}-${setsAway}` : "syn:halftime",
      "halftime",
      cfg.branch === "volleyball"
        ? `🏐 نهاية شوط — الأشواط: ${scoreText(cfg, setsHome, setsAway)}`
        : `⏸️ نهاية الشوط 1 — النتيجة: ${scoreText(cfg, home, away)}`);
  }
  if (phase.status === "live" && phase.period === 2 && prev?.status === "halftime") {
    addSynthetic("syn:period2", "resume",
      `▶️ انطلق الشوط الثاني · ${scoreText(cfg, home, away)}`);
  }
  if (phase.status === "finished") {
    addSynthetic("syn:fulltime", "fulltime",
      cfg.branch === "volleyball"
        ? `🏁 نهاية المباراة — الأشواط: ${scoreText(cfg, setsHome, setsAway)}`
        : `🏁 نهاية المباراة — النتيجة النهائية: ${scoreText(cfg, home, away)}`);
  }
  // Handball has too many goals for incident polling on the free quota:
  // record score changes as one event per new scoreline instead.
  if (cfg.branch === "handball" && prev &&
      (home !== prev.scoreHome || away !== prev.scoreAway) &&
      phase.status !== "before") {
    const tarajiScored = cfg.taraji === "home"
      ? home > prev.scoreHome : away > prev.scoreAway;
    addSynthetic(`syn:score:${home}-${away}`,
      tarajiScored ? "goal-taraji" : "goal-opp",
      `${tarajiScored ? "🤾 هدف للترجي" : "🤾 هدف للمنافس"} في الدقيقة ${minuteNow} · ${scoreText(cfg, home, away)}`);
  }
  if (cfg.branch === "volleyball" && prev &&
      (setsHome !== prev.setsHome || setsAway !== prev.setsAway) &&
      phase.status !== "before") {
    addSynthetic(`syn:set:${setsHome}-${setsAway}`, "set",
      `🏐 شوط ${setsHome + setsAway} انتهى — الأشواط: ${scoreText(cfg, setsHome, setsAway)}`);
  }
  for (const e of incidentEvents(incidents, cfg, now)) {
    if (!byId.has(e.id)) byId.set(e.id, e);
  }
  const events = [...byId.values()]
    .sort((a, b) => a.minute - b.minute || a.ts - b.ts)
    .slice(-60);

  let firstGoalMinute = prev?.firstGoalMinute ?? null;
  if (cfg.branch === "football" && firstGoalMinute === null) {
    const goals = events.filter((e) => e.type.startsWith("goal-"));
    if (goals.length) firstGoalMinute = Math.min(...goals.map((g) => g.minute));
  }

  return {
    status: phase.status,
    period: phase.period,
    running: phase.running,
    startedAt: clock.startedAt,
    elapsedBase: Math.min(clock.elapsedBase, cfg.clockCapSec),
    scoreHome: home,
    scoreAway: away,
    setsHome, setsAway, pointsHome, pointsAway,
    events,
    firstGoalMinute,
    source: "bridge",
    updatedAt: now,
    providerMatchId: (ev.id as number | string | undefined) ?? prev?.providerMatchId,
  };
}

// Write only on a meaningful change, so Supabase rows (and the board's
// "new event" notifications) do not churn every poll.
function meaningfulChange(prev: LiveState | null, next: LiveState): boolean {
  if (!prev) return next.status !== "before";
  return prev.status !== next.status ||
    prev.period !== next.period ||
    prev.running !== next.running ||
    prev.scoreHome !== next.scoreHome ||
    prev.scoreAway !== next.scoreAway ||
    prev.setsHome !== next.setsHome ||
    prev.setsAway !== next.setsAway ||
    prev.pointsHome !== next.pointsHome ||
    prev.pointsAway !== next.pointsAway ||
    prev.startedAt !== next.startedAt ||
    prev.elapsedBase !== next.elapsedBase ||
    prev.events.length !== next.events.length ||
    prev.providerMatchId !== next.providerMatchId;
}

// A fresh manual entry from the owner desk wins over the bridge for a
// while: the desk is the human fallback when the provider is wrong.
function manualOverrideActive(
  prev: LiveState | null,
  now: number,
  overrideMinutes: number,
): boolean {
  if (!prev || prev.source !== "manual-fallback") return false;
  if (prev.status === "before" || prev.status === "finished") return false;
  return now - (prev.updatedAt || 0) < overrideMinutes * 60 * 1000;
}

// Dam wa Dhahab live-score bridge (Supabase Edge Function).
//
// Called every minute by pg_cron (see supabase/sql/live-bridge-cron.sql).
// Outside the two match windows it exits immediately WITHOUT calling the
// provider; inside a window it polls SportsAPI Pro V2 every 3rd minute
// and upserts the board state into Supabase votes (live:<matchId>) as
// the owner account row, which is the only row index.html trusts.
//
// Secrets (Supabase Edge Function secrets, never in this repo):
//   SPORTS_API_KEY            SportsAPI Pro key (x-api-key header)
//   LIVE_CRON_SECRET          shared secret pg_cron sends as x-cron-secret
//   LIVE_OWNER_USER_ID        optional; resolved from profiles otherwise
//   LIVE_MANUAL_OVERRIDE_MIN  optional, default 15
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected by Supabase.



const PROVIDER_BASE = "https://api.sportsapipro.com/v2";

function env(name: string): string {
  return Deno.env.get(name) ?? "";
}

async function provider(path: string): Promise<unknown> {
  const res = await fetch(`${PROVIDER_BASE}${path}`, {
    headers: { "x-api-key": env("SPORTS_API_KEY") },
  });
  if (!res.ok) throw new Error(`provider ${path} -> ${res.status}`);
  return await res.json();
}

async function sb(path: string, init: RequestInit = {}): Promise<unknown> {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const res = await fetch(`${env("SUPABASE_URL")}${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) throw new Error(`supabase ${path} -> ${res.status}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

let ownerIdCache = "";
async function ownerId(): Promise<string> {
  if (env("LIVE_OWNER_USER_ID")) return env("LIVE_OWNER_USER_ID");
  if (ownerIdCache) return ownerIdCache;
  const rows = await sb(
    "/rest/v1/profiles?select=id&username=eq.dam-wa-dhahab&limit=1",
  ) as Array<{ id: string }>;
  if (!rows?.length) throw new Error("owner profile dam-wa-dhahab not found");
  ownerIdCache = rows[0].id;
  return ownerIdCache;
}

async function readPrev(cfg: FixtureCfg, uid: string): Promise<LiveState | null> {
  const rows = await sb(
    `/rest/v1/votes?select=choice&user_id=eq.${uid}` +
      `&category=eq.${encodeURIComponent(cfg.category)}&period=eq.all&limit=1`,
  ) as Array<{ choice: string }>;
  if (!rows?.length) return null;
  try {
    return JSON.parse(rows[0].choice) as LiveState;
  } catch {
    return null;
  }
}

async function writeState(cfg: FixtureCfg, uid: string, st: LiveState) {
  await sb("/rest/v1/votes?on_conflict=user_id,category,period", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      user_id: uid,
      category: cfg.category,
      choice: JSON.stringify(st),
      period: "all",
    }),
  });
}

async function pollFixture(cfg: FixtureCfg, now: Date): Promise<string> {
  const uid = await ownerId();
  const prev = await readPrev(cfg, uid);
  const overrideMin = Number(env("LIVE_MANUAL_OVERRIDE_MIN") || 15);
  if (manualOverrideActive(prev, now.getTime(), overrideMin)) {
    return `${cfg.branch}: manual desk override, bridge paused`;
  }
  if (prev?.status === "finished" && prev.source === "bridge") {
    return `${cfg.branch}: already finished, no provider call`;
  }

  // Discover the provider match id once, then reuse it from the state.
  let matchId = prev?.providerMatchId;
  let event: Record<string, unknown> | null = null;
  if (!matchId) {
    const schedule = await provider(
      `/${cfg.sport}/schedule/${cfg.date}?timezoneName=Africa/Tunis`,
    );
    event = findFixtureEvent(schedule, cfg);
    if (!event) return `${cfg.branch}: fixture not found in schedule yet`;
    matchId = event.id as number;
  } else {
    const detail = await provider(`/${cfg.sport}/match/${matchId}`);
    const d = detail as Record<string, unknown>;
    event = (d.event ?? d.match ?? d.data ?? d) as Record<string, unknown>;
    if (!event || event.id === undefined) {
      // Shape drift: fall back to the schedule row for this id.
      const schedule = await provider(
        `/${cfg.sport}/schedule/${cfg.date}?timezoneName=Africa/Tunis`,
      );
      event = findFixtureEvent(schedule, cfg);
      if (!event) return `${cfg.branch}: match detail unreadable`;
    }
  }

  // Football incidents only when the scoreline/status moved, to stay
  // inside the free quota. Handball goals come from score changes.
  let incidents: unknown = null;
  if (cfg.branch === "football") {
    const probe = mergeState(cfg, prev, event, null, now.getTime());
    const scoreMoved = !prev ||
      probe.scoreHome !== prev.scoreHome ||
      probe.scoreAway !== prev.scoreAway ||
      probe.status !== prev.status;
    if (scoreMoved && probe.status !== "before") {
      try {
        incidents = await provider(`/${cfg.sport}/match/${matchId}/incidents`);
      } catch {
        incidents = null; // score still publishes without scorer names
      }
    }
  }

  const next = mergeState(cfg, prev, event, incidents, now.getTime());
  if (!meaningfulChange(prev, next)) {
    return `${cfg.branch}: no change (${next.scoreHome}-${next.scoreAway})`;
  }
  await writeState(cfg, uid, next);
  return `${cfg.branch}: wrote ${next.status} ${next.scoreHome}-${next.scoreAway}` +
    ` period ${next.period}, ${next.events.length} events`;
}

Deno.serve(async (req: Request) => {
  const secret = env("LIVE_CRON_SECRET");
  if (!secret || req.headers.get("x-cron-secret") !== secret) {
    return new Response("unauthorized", { status: 401 });
  }
  if (!env("SPORTS_API_KEY")) {
    return Response.json({ ok: false, error: "SPORTS_API_KEY secret missing" },
      { status: 500 });
  }
  const url = new URL(req.url);
  const force = url.searchParams.get("force") === "1";
  const now = new Date();
  const fixtures = activeFixtures(now);
  if (!fixtures.length) {
    return Response.json({ ok: true, skipped: "outside match windows" });
  }
  if (!force && !isPollMinute(now)) {
    return Response.json({ ok: true, skipped: "not a poll minute (3-min gate)" });
  }
  const results: string[] = [];
  for (const cfg of fixtures) {
    try {
      results.push(await pollFixture(cfg, now));
    } catch (e) {
      results.push(`${cfg.branch}: ERROR ${e instanceof Error ? e.message : e}`);
    }
  }
  return Response.json({ ok: true, results });
});
