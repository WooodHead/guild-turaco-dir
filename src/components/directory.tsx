import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type CategoryId,
  type EstimateInputs,
  type PricingModel,
} from "../lib/catalog";
import { DEFAULT_INPUTS, PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account } = useAccount();

  const [inputs, setInputs] = useState<EstimateInputs>(DEFAULT_INPUTS);
  const [cat, setCat] = useState<"all" | CategoryId>("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | PricingModel>("all");
  const [sortBy, setSortBy] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(20);
  const [selected, setSelected] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => { trackEvent("directory_visit", "/", locale); }, [locale]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = 0;
    for (const it of items) map[it.cat] = (map[it.cat] || 0) + 1;
    return map;
  }, []);

  const range = useMemo(() => middleRange(inputs), [inputs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.desc} ${it.cat} ${it.oss?.repo || ""} ${it.oss?.license || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const scored = list.map((it) => ({ it, est: estimateMonthly(it, inputs) }));
    scored.sort((a, b) => {
      if (sortBy === "name") return a.it.name.localeCompare(b.it.name);
      if (sortBy === "low") return (a.est ?? 1e9) - (b.est ?? 1e9);
      if (sortBy === "high") return (b.est ?? -1) - (a.est ?? -1);
      const rank = (x: typeof a) => (x.it.rate ? 0 : x.it.model === "oss" ? 1 : 2);
      const dr = rank(a) - rank(b);
      if (dr !== 0) return dr;
      if (a.it.model === "oss" && b.it.model === "oss") return (b.it.oss?.stars || 0) - (a.it.oss?.stars || 0);
      return a.it.name.localeCompare(b.it.name);
    });
    return scored;
  }, [cat, pricingFilter, query, sortBy, inputs]);

  const visible = filtered.slice(0, limit);
  const remaining = Math.max(0, filtered.length - visible.length);
  const ossRepos = useMemo(
    () => items.filter((it) => it.model === "oss" && it.oss).sort((a, b) => (b.oss?.stars || 0) - (a.oss?.stars || 0)).slice(0, 6),
    [],
  );

  const toggleSelect = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      return [...prev, slug];
    });
  };

  const savePreset = async () => {
    setSavedNotice(null);
    if (!account.loggedIn) { setSavedNotice(m.signInRequiredPreset); return; }
    const label = `${inputs.members} mem · ${inputs.paidMembers} paid · $${inputs.gmvMo} GMV (${inputs.cycle})`;
    const res = await fetch("/api/presets", {
      method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include",
      body: JSON.stringify({ label, creators: inputs.members, channels: inputs.paidMembers, hoursMo: inputs.gmvMo, cycle: inputs.cycle }),
    });
    if (res.ok) { setSavedNotice(m.ctaSavedPreset); trackEvent("budget_saved", "/", locale, { gmvMo: inputs.gmvMo }); }
  };

  const sampleHref = `/api/export/workbook?mode=sample&members=${inputs.members}&paidMembers=${inputs.paidMembers}&gmvMo=${inputs.gmvMo}&cycle=${inputs.cycle}`;

  return (
    <>
      <section className="gt-masthead">
        <span className="gt-eyebrow">{fmt(m.badgeCount, { count: items.length })}</span>
        <h1 className="gt-hero-title">{m.heroTitle}</h1>
        <p className="gt-hero-sub">{m.heroSubtitle}</p>
      </section>

      <div className="gt-ledger-wrap">
        <div className="gt-ledger">
          <label className="gt-field">
            <span className="gt-field-label">{m.membersLabel}</span>
            <input type="number" min={1} max={500000} className="gt-input gt-mono" value={inputs.members}
              onChange={(e) => setInputs((s) => ({ ...s, members: Math.max(1, Math.min(500000, Number(e.target.value) || 1)) }))} />
          </label>
          <label className="gt-field">
            <span className="gt-field-label">{m.paidLabel}</span>
            <input type="number" min={0} max={500000} className="gt-input gt-mono" value={inputs.paidMembers}
              onChange={(e) => setInputs((s) => ({ ...s, paidMembers: Math.max(0, Math.min(500000, Number(e.target.value) || 0)) }))} />
          </label>
          <label className="gt-field">
            <span className="gt-field-label">{m.gmvLabel}</span>
            <input type="number" min={0} max={10000000} step={250} className="gt-input gt-mono" value={inputs.gmvMo}
              onChange={(e) => setInputs((s) => ({ ...s, gmvMo: Math.max(0, Math.min(10000000, Number(e.target.value) || 0)) }))} />
          </label>
          <div className="gt-field">
            <span className="gt-field-label">{m.cycleLabel}</span>
            <div className="gt-cycle-seg">
              <button type="button" className={inputs.cycle === "annual" ? "is-active" : undefined} onClick={() => setInputs((s) => ({ ...s, cycle: "annual" }))}>{m.cycleAnnual}</button>
              <button type="button" className={inputs.cycle === "monthly" ? "is-active" : undefined} onClick={() => setInputs((s) => ({ ...s, cycle: "monthly" }))}>{m.cycleMonthly}</button>
            </div>
          </div>
          <div className="gt-ledger-out">
            <div>
              <div className="gt-est-label">{m.estLabel}</div>
              <div className="gt-est-num">{formatMoney(range.low)} – {formatMoney(range.high)}</div>
              <div className="gt-est-note">{fmt(m.estRangeNote, { n: range.sampleCount })}{savedNotice ? ` · ${savedNotice}` : ""}</div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button type="button" className="gt-btn gt-btn-forest" onClick={() => void savePreset()}>{m.ctaSavePreset}</button>
              <a className="gt-btn gt-btn-secondary" href={sampleHref} onClick={() => trackEvent("sample_download", "/", locale)}>{m.ctaSample}</a>
            </div>
          </div>
        </div>
      </div>

      <main className="gt-main">
        <div className="gt-tabs" role="tablist" aria-label="Categories">
          <button type="button" role="tab" aria-selected={cat === "all"} className={`gt-tab ${cat === "all" ? "is-active" : ""}`} onClick={() => { setCat("all"); setLimit(20); }}>
            {m.catAll} <span className="gt-tab-count">{catCounts.all}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className={`gt-tab ${cat === c ? "is-active" : ""}`} onClick={() => { setCat(c); setLimit(20); }}>
              {categoryLabel(c, m)} <span className="gt-tab-count">{catCounts[c] || 0}</span>
            </button>
          ))}
        </div>

        <div className="gt-toolbar">
          <input type="search" className="gt-search" placeholder={m.searchPlaceholder} value={query} onChange={(e) => { setQuery(e.target.value); setLimit(20); }} />
          <select className="gt-select" aria-label={m.filterAllPricing} value={pricingFilter} onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setLimit(20); }}>
            <option value="all">{m.filterAllPricing}</option>
            <option value="commercial">{m.filterVerifiedUsd}</option>
            <option value="freemium">{m.filterFreemium}</option>
            <option value="oss">{m.filterOss}</option>
            <option value="quote">{m.filterQuote}</option>
          </select>
          <select className="gt-select" aria-label={m.sortRecommended} value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
            <option value="rec">{m.sortRecommended}</option>
            <option value="low">{m.sortLowest}</option>
            <option value="high">{m.sortHighest}</option>
            <option value="name">{m.sortName}</option>
          </select>
          <div className="gt-view-toggle" role="group" aria-label="View mode">
            <button type="button" className={view === "grid" ? "is-active" : undefined} onClick={() => setView("grid")}>{m.viewGrid}</button>
            <button type="button" className={view === "table" ? "is-active" : undefined} onClick={() => setView("table")}>{m.viewTable}</button>
          </div>
        </div>

        <div className="gt-count-line">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</div>

        {filtered.length === 0 ? (
          <div className="gt-panel" style={{ textAlign: "center", padding: 36 }}>
            <p style={{ margin: "0 0 12px", color: "var(--gt-ink-muted)" }}>{m.noResults}</p>
            <button type="button" className="gt-btn gt-btn-secondary" onClick={() => { setCat("all"); setPricingFilter("all"); setQuery(""); setSortBy("rec"); setLimit(20); }}>{m.resetFilters}</button>
          </div>
        ) : view === "grid" ? (
          <div className="gt-split-grid">
            {visible.map(({ it, est }, idx) => (
              <article key={it.slug} className="gt-split-card">
                <a href={localizePath(`/tools/${it.slug}`, locale)} aria-label={it.name}>
                  <img src={previewPath(it.slug)} alt={`${it.name} homepage preview`} width={320} height={200} className="gt-split-thumb" loading={idx < 6 ? "eager" : "lazy"} />
                </a>
                <div className="gt-split-body">
                  <div className="gt-card-head">
                    <img src={logoPath(it.slug)} alt="" width={24} height={24} className="gt-logo" loading={idx < 6 ? "eager" : "lazy"} />
                    <a className="gt-card-title" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                  </div>
                  <div className="gt-badges">
                    <span className={`gt-badge ${it.model === "commercial" ? "gt-badge-forest" : it.model === "oss" ? "gt-badge-terra" : ""}`}>{modelLabel(it.model, m)}</span>
                    <span className="gt-badge">{categoryLabel(it.cat, m)}</span>
                    {it.rate?.txFeePct ? <span className="gt-badge gt-badge-terra">+{it.rate.txFeePct}%</span> : null}
                  </div>
                  <p className="gt-card-desc">{it.desc}</p>
                  <div className="gt-card-foot">
                    <div>
                      <div className="gt-price-est">{est === null ? m.modelQuote : est === 0 ? "$0" : `${formatMoney(est)}${m.perMoSuffix}`}</div>
                      <div className="gt-price-sub">
                        {it.rate
                          ? `${formatMoney(inputs.cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate)}${it.rate.txFeePct ? ` + ${it.rate.txFeePct}%` : ""} · ${unitLabel(it.rate.unit, m)}`
                          : it.oss
                            ? `${it.oss.license} · ${it.oss.stars.toLocaleString("en-US")} ${m.starsLabel}`
                            : m.unitQuote}
                      </div>
                    </div>
                    <div className="gt-card-actions">
                      <label className="gt-check-label">
                        <input type="checkbox" checked={selected.includes(it.slug)} onChange={() => toggleSelect(it.slug)} />
                        <span>{m.btnCompare}</span>
                      </label>
                      <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="gt-table-wrap">
            <table className="gt-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colModel}</th><th>{m.colRate}</th><th>{m.colEstMo}</th><th>{m.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(({ it, est }) => (
                  <tr key={it.slug}>
                    <td>
                      <a className="gt-tbl-brand" href={localizePath(`/tools/${it.slug}`, locale)}>
                        <img src={logoPath(it.slug)} alt="" width={22} height={22} className="gt-logo" loading="lazy" />
                        <span>{it.name}</span>
                      </a>
                    </td>
                    <td>{categoryLabel(it.cat, m)}</td>
                    <td><span className="gt-badge">{modelLabel(it.model, m)}</span></td>
                    <td className="gt-mono">
                      {it.rate ? `${formatMoney(inputs.cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate)}${it.rate.txFeePct ? ` + ${it.rate.txFeePct}%` : ""}` : it.oss ? it.oss.license : m.modelQuote}
                    </td>
                    <td className="gt-mono"><strong>{est === null ? "—" : `${formatMoney(est)}${m.perMoSuffix}`}</strong></td>
                    <td><a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {remaining > 0 && (
          <div className="gt-load-more">
            <button type="button" className="gt-btn gt-btn-secondary" onClick={() => setLimit((n) => n + 20)}>{fmt(m.loadMore, { remaining })}</button>
          </div>
        )}

        <section className="gt-oss-band">
          <h2 style={{ fontSize: 22, marginBottom: 4 }}>{m.ossSectionTitle}</h2>
          <p style={{ margin: 0, color: "var(--gt-ink-muted)", fontSize: 14 }}>{m.ossSectionSub}</p>
          <div className="gt-oss-grid">
            {ossRepos.map((it) => (
              <article key={it.slug} className="gt-oss-item">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ fontWeight: 700, color: "var(--gt-ink)" }}>{it.name}</a>
                  <span className="gt-badge gt-badge-terra">{it.oss?.license}</span>
                </div>
                <p style={{ margin: 0, fontSize: 12.5, color: "var(--gt-ink-muted)" }}>{it.desc}</p>
                <div className="gt-mono" style={{ fontSize: 12, color: "var(--gt-ink-faint)", marginTop: "auto" }}>
                  ★ {it.oss?.stars.toLocaleString("en-US")} {m.starsLabel} · {m.updatedLabel} {it.oss?.pushedAt}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
      </main>

      {selected.length > 0 && (
        <div className="gt-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: selected.length })}</span>
          {selected.length === 2 && (
            <a className="gt-btn gt-btn-forest" style={{ height: 30 }} href={localizePath(`/compare/${selected[0]}-vs-${selected[1]}`, locale)}>{m.compareBarOpen}</a>
          )}
          <button type="button" className="gt-btn gt-btn-secondary" style={{ height: 30 }} onClick={() => setSelected([])}>{m.compareBarClear}</button>
        </div>
      )}
    </>
  );
}
