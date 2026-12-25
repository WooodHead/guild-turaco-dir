import { useEffect, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug, estimateMonthly, formatMoney, items, logoPath, previewPath } from "../lib/catalog";
import { DEFAULT_INPUTS } from "../lib/constants";
import { loadGuideDoc, type GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const item = bySlug.get(slug);
  if (!item) return <main className="gt-main"><div className="gt-panel"><h1>404</h1><a href={localizePath("/", locale)}>{m.toolBack}</a></div></main>;
  const estAnnual = estimateMonthly(item, { ...DEFAULT_INPUTS, cycle: "annual" });
  const estMonthly = estimateMonthly(item, { ...DEFAULT_INPUTS, cycle: "monthly" });
  const related = items.filter((x) => x.cat === item.cat && x.slug !== item.slug).slice(0, 6);

  return (
    <main className="gt-main">
      <p style={{ margin: "0 0 14px" }}><a href={localizePath("/", locale)}>← {m.toolBack}</a></p>
      <div className="gt-two-col" style={{ alignItems: "start" }}>
        <div className="gt-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={logoPath(item.slug)} alt="" width={40} height={40} className="gt-logo" style={{ width: 40, height: 40 }} />
            <div>
              <h1 style={{ fontSize: 28 }}>{item.name}</h1>
              <div className="gt-badges" style={{ marginTop: 4 }}>
                <span className="gt-badge gt-badge-forest">{categoryLabel(item.cat, m)}</span>
                <span className="gt-badge">{modelLabel(item.model, m)}</span>
                {item.rate?.txFeePct ? <span className="gt-badge gt-badge-terra">+{item.rate.txFeePct}%</span> : null}
              </div>
            </div>
          </div>
          <p style={{ margin: 0, color: "var(--gt-ink-muted)", fontSize: 15 }}>{item.desc}</p>

          {item.rate && (
            <div style={{ paddingTop: 12, borderTop: "1px solid var(--gt-border)", display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--gt-ink-muted)" }}>{item.rate.planName} · {unitLabel(item.rate.unit, m)}</div>
              <div className="gt-mono" style={{ fontSize: 25, fontWeight: 600 }}>
                {formatMoney(item.rate.annualMonthly)}{m.perMoSuffix}{item.rate.txFeePct ? ` + ${item.rate.txFeePct}%` : ""}
                <span style={{ fontSize: 13, color: "var(--gt-ink-faint)", marginLeft: 8 }}>({m.cycleMonthly}: {formatMoney(item.rate.monthlyRate)})</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--gt-ink-muted)" }}>
                {fmt(m.toolEstAtCurrent, { mem: DEFAULT_INPUTS.members, paid: DEFAULT_INPUTS.paidMembers, gmv: DEFAULT_INPUTS.gmvMo, cycle: m.cycleAnnual })}: <strong className="gt-mono">{estAnnual !== null ? `${formatMoney(estAnnual)}${m.perMoSuffix}` : "—"}</strong>
                {estMonthly !== null && <> · {m.cycleMonthly}: <strong className="gt-mono">{formatMoney(estMonthly)}{m.perMoSuffix}</strong></>}
              </div>
              <div style={{ fontSize: 13.5, color: "var(--gt-ink-muted)", marginTop: 4 }}><strong>{m.toolPricingNote}:</strong> {item.rate.note}</div>
              <div style={{ fontSize: 12.5, color: "var(--gt-ink-faint)" }}>{m.toolVerifiedDate}: {item.rate.verifiedDate}</div>
            </div>
          )}

          {item.oss && (
            <div style={{ paddingTop: 12, borderTop: "1px solid var(--gt-border)", display: "flex", flexDirection: "column", gap: 6 }}>
              <div><strong>{m.toolOssLicense}:</strong> <span className="gt-badge gt-badge-terra">{item.oss.license}</span></div>
              <div className="gt-mono"><strong>{m.toolOssStars}:</strong> {item.oss.stars.toLocaleString("en-US")} · {m.updatedLabel}: {item.oss.pushedAt}</div>
              <a href={`https://github.com/${item.oss.repo}`} target="_blank" rel="noopener noreferrer">{m.openRepo}: {item.oss.repo}</a>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 6 }}>
            <a className="gt-btn gt-btn-forest" href={item.url} target="_blank" rel="noopener noreferrer">{m.toolVisitSite}</a>
            <a className="gt-btn gt-btn-secondary" href={item.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
          </div>
        </div>

        <figure style={{ margin: 0, border: "1px solid var(--gt-border)", borderRadius: 10, overflow: "hidden", background: "var(--gt-surface)" }}>
          <img src={previewPath(item.slug)} alt={`${item.name} screenshot`} width={640} height={400} style={{ width: "100%", height: "auto", aspectRatio: "16 / 10", objectFit: "cover", objectPosition: "top center" }} />
        </figure>
      </div>

      <section style={{ marginTop: 28 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>{m.toolRelated}</h2>
        <div className="gt-three-col">
          {related.map((r) => (
            <a key={r.slug} href={localizePath(`/tools/${r.slug}`, locale)} className="gt-panel" style={{ padding: 14, display: "flex", alignItems: "center", gap: 10, color: "var(--gt-ink)" }}>
              <img src={logoPath(r.slug)} alt="" width={28} height={28} className="gt-logo" loading="lazy" />
              <div>
                <div style={{ fontWeight: 700 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: "var(--gt-ink-faint)" }}>{modelLabel(r.model, m)}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="gt-main">
      <div className="gt-sub-head"><h1>{m.compareTitle}</h1><p>{m.compareSub}</p></div>
      <div className="gt-three-col">
        {COMPARE_PAIRS.map((p) => (
          <a key={p.slug} href={localizePath(`/compare/${p.slug}`, locale)} className="gt-panel" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 6, color: "var(--gt-ink)" }}>
            <strong style={{ fontSize: 15.5 }}>{p.title}</strong>
            <span style={{ fontSize: 13, color: "var(--gt-ink-muted)" }}>{p.focus}</span>
          </a>
        ))}
      </div>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function ComparePairView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const parts = slug.split("-vs-");
  const a = bySlug.get(parts[0] || "");
  const b = bySlug.get(parts[1] || "");
  if (!a || !b) return <CompareIndexView locale={locale} m={m} />;

  return (
    <main className="gt-main">
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/compare", locale)}>← {m.navCompare}</a></p>
      <div className="gt-sub-head">
        <h1>{a.name} vs {b.name}</h1>
        <p>{fmt(m.toolEstAtCurrent, { mem: DEFAULT_INPUTS.members, paid: DEFAULT_INPUTS.paidMembers, gmv: DEFAULT_INPUTS.gmvMo, cycle: m.cycleAnnual })}</p>
      </div>
      <div className="gt-two-col">
        {[a, b].map((it) => {
          const estA = estimateMonthly(it, { ...DEFAULT_INPUTS, cycle: "annual" });
          const estM = estimateMonthly(it, { ...DEFAULT_INPUTS, cycle: "monthly" });
          return (
            <div key={it.slug} className="gt-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img src={logoPath(it.slug)} alt="" width={34} height={34} className="gt-logo" />
                <h2 style={{ fontSize: 22 }}>{it.name}</h2>
              </div>
              <img src={previewPath(it.slug)} alt={`${it.name} preview`} width={480} height={300} style={{ width: "100%", height: "auto", aspectRatio: "16 / 10", objectFit: "cover", objectPosition: "top center", borderRadius: 7, border: "1px solid var(--gt-border)" }} />
              <p style={{ margin: 0, color: "var(--gt-ink-muted)" }}>{it.desc}</p>
              <div className="gt-mono" style={{ fontSize: 22, fontWeight: 600 }}>
                {estA === null ? m.modelQuote : `${formatMoney(estA)}${m.perMoSuffix}`}
                {estM !== null && <span style={{ fontSize: 13, color: "var(--gt-ink-faint)", marginLeft: 8 }}>({m.cycleMonthly}: {formatMoney(estM)})</span>}
              </div>
              {it.rate && <p style={{ margin: 0, fontSize: 13, color: "var(--gt-ink-muted)" }}>{it.rate.note}</p>}
              {it.oss && <p style={{ margin: 0, fontSize: 13, color: "var(--gt-ink-muted)" }}>{it.oss.repo} · {it.oss.license} · {it.oss.stars.toLocaleString("en-US")} {m.starsLabel}</p>}
              <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
                <a className="gt-btn gt-btn-forest" href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                <a className="gt-btn gt-btn-secondary" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
              </div>
            </div>
          );
        })}
      </div>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="gt-main">
      <div className="gt-sub-head"><h1>{m.budgetTitle}</h1><p>{m.budgetSub}</p></div>
      <div className="gt-three-col">
        {BUDGET_SCENARIOS.map((s) => (
          <a key={s.slug} href={localizePath(`/budget/${s.slug}`, locale)} className="gt-panel" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 6, color: "var(--gt-ink)" }}>
            <strong style={{ fontSize: 15 }}>{s.title}</strong>
            <span style={{ fontSize: 13, color: "var(--gt-ink-muted)" }}>{s.persona}</span>
          </a>
        ))}
      </div>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetScenarioView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const s = BUDGET_SCENARIOS.find((x) => x.slug === slug);
  if (!s) return <BudgetIndexView locale={locale} m={m} />;
  const rows = items.filter((it) => it.rate || it.model === "oss").map((it) => ({ it, est: estimateMonthly(it, s) ?? 0 })).sort((a, b) => a.est - b.est);

  return (
    <main className="gt-main">
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/budget", locale)}>← {m.navBudget}</a></p>
      <div className="gt-sub-head">
        <h1>{s.title}</h1>
        <p>{s.persona} · {s.members} members · {s.paidMembers} paid · ${s.gmvMo} GMV · {s.cycle}</p>
      </div>
      <div className="gt-table-wrap">
        <table className="gt-table">
          <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colUnit}</th><th>{m.colEstMo}</th></tr></thead>
          <tbody>
            {rows.map(({ it, est }) => (
              <tr key={it.slug}>
                <td><a href={localizePath(`/tools/${it.slug}`, locale)}><strong>{it.name}</strong></a></td>
                <td>{categoryLabel(it.cat, m)}</td>
                <td>{it.rate ? (it.rate.txFeePct ? `${unitLabel(it.rate.unit, m)} (+${it.rate.txFeePct}%)` : unitLabel(it.rate.unit, m)) : m.modelOss}</td>
                <td className="gt-mono"><strong>{formatMoney(est)}{m.perMoSuffix}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuidesIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const isZh = locale === "zh" || locale === "zh-tw";
  return (
    <main className="gt-main">
      <div className="gt-sub-head"><h1>{m.guidesTitle}</h1><p>{m.guidesSub}</p></div>
      <div className="gt-two-col">
        {GUIDES.map((g) => (
          <a key={g.slug} href={localizePath(`/guides/${g.slug}`, locale)} className="gt-panel" style={{ display: "flex", flexDirection: "column", gap: 8, color: "var(--gt-ink)" }}>
            <div className="gt-mono" style={{ fontSize: 12, color: "var(--gt-terra)" }}>{g.publishedDate}</div>
            <h2 style={{ fontSize: 20 }}>{isZh ? g.titleZh : g.titleEn}</h2>
            <p style={{ margin: 0, color: "var(--gt-ink-muted)", fontSize: 14 }}>{isZh ? g.summaryZh : g.summaryEn}</p>
          </a>
        ))}
      </div>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuideArticleView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const [doc, setDoc] = useState<GuideDoc | null>(null);
  useEffect(() => { void loadGuideDoc(slug, locale).then(setDoc); }, [slug, locale]);
  if (!doc) return <main className="gt-main"><div className="gt-panel">{m.loadingText}</div></main>;

  return (
    <main className="gt-main" style={{ maxWidth: 960 }}>
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/guides", locale)}>← {m.navGuides}</a></p>
      <article className="gt-panel" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <div className="gt-mono" style={{ fontSize: 12, color: "var(--gt-terra)", marginBottom: 6 }}>{doc.publishedDate}</div>
          <h1 style={{ fontSize: "clamp(24px, 3vw, 34px)", marginBottom: 8 }}>{doc.title}</h1>
          {doc.subtitle && <p style={{ margin: 0, color: "var(--gt-ink-muted)", fontSize: 15.5 }}>{doc.subtitle}</p>}
        </div>
        {doc.sections.map((sec, idx) => (
          <section key={idx} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h2 style={{ fontSize: 21 }}>{sec.heading}</h2>
            {sec.paragraphs?.map((p, i) => <p key={i} style={{ margin: 0, lineHeight: 1.7 }}>{p}</p>)}
            {sec.bullets && <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>{sec.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
            {sec.table && (
              <div className="gt-table-wrap">
                <table className="gt-table">
                  <thead><tr>{sec.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, ri) => <tr key={ri}>{r.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 && (
          <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h2 style={{ fontSize: 20 }}>{m.guideFaq}</h2>
            {doc.faqs.map((f, i) => (
              <div key={i} style={{ paddingTop: 8, borderTop: i > 0 ? "1px solid var(--gt-border)" : 0 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{f.q}</div>
                <p style={{ margin: 0, color: "var(--gt-ink-muted)" }}>{f.a}</p>
              </div>
            ))}
          </section>
        )}
        {doc.sources && doc.sources.length > 0 && (
          <section style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 12, borderTop: "1px solid var(--gt-border)" }}>
            <h2 style={{ fontSize: 17 }}>{m.guideSources}</h2>
            <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.65 }}>
              {doc.sources.map((s, i) => <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          </section>
        )}
      </article>
      <aside className="gt-disclaimer"><strong>{m.disclaimerTitle}:</strong> {doc.disclaimer || m.disclaimerBody}</aside>
    </main>
  );
}
