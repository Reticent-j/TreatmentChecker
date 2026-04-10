import { useState } from 'react'
import { conditions, SPECIALTIES } from './data'

// ── Helpers ────────────────────────────────────────────────────────────────

const CATEGORY_META = {
  'First line':  { label: 'First Line',  className: 'badge--first'  },
  'Second line': { label: 'Second Line', className: 'badge--second' },
  'Off label':   { label: 'Off Label',   className: 'badge--off'    },
}

const FILTERS = [
  { key: 'all',    label: 'All'         },
  { key: 'first',  label: 'First Line'  },
  { key: 'second', label: 'Second Line' },
  { key: 'off',    label: 'Off Label'   },
]

function matchesFilter(treatment, filter) {
  if (filter === 'all')    return true
  if (filter === 'first')  return treatment.category === 'First line'
  if (filter === 'second') return treatment.category === 'Second line'
  if (filter === 'off')    return treatment.category === 'Off label'
  return true
}

// ── SearchIcon ─────────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

// ── TreatmentCard ──────────────────────────────────────────────────────────

function TreatmentCard({ treatment }) {
  const [expanded, setExpanded] = useState(false)
  const meta = CATEGORY_META[treatment.category] || CATEGORY_META['Off label']

  return (
    <div
      className={`card ${expanded ? 'card--expanded' : ''}`}
      onClick={() => setExpanded(e => !e)}
      role="button"
      aria-expanded={expanded}
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setExpanded(v => !v)}
    >
      <div className="card__header">
        <div className="card__title-row">
          <h3 className="card__name">{treatment.name}</h3>
          <span className={`badge ${meta.className}`}>{meta.label}</span>
        </div>
        <span className="card__chevron">{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div className="card__body">
          <div className="card__section">
            <p className="card__label">How it works</p>
            <p className="card__text">{treatment.mechanism}</p>
          </div>

          <div className="card__section">
            <p className="card__label">Why a clinician might choose it</p>
            <p className="card__text">{treatment.whyUsed}</p>
          </div>

          {treatment.efficacy && (
            <div className="card__section">
              <p className="card__label">Clinical Efficacy</p>
              <p className="card__text">{treatment.efficacy}</p>
            </div>
          )}

          <div className="card__section">
            <p className="card__label">Adverse Effects</p>
            {treatment.adverseEffects ? (
              <table className="ae-table">
                <thead>
                  <tr>
                    <th className="ae-th ae-th--effect">Effect</th>
                    <th className="ae-th ae-th--prev">Prevalence</th>
                  </tr>
                </thead>
                <tbody>
                  {treatment.adverseEffects.map((ae, i) => (
                    <tr key={i} className="ae-row">
                      <td className="ae-effect">{ae.effect}</td>
                      <td className="ae-prevalence">{ae.prevalence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <ul className="card__risks">
                {treatment.risks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
          </div>

          {treatment.notes && (
            <div className="card__section card__notes">
              <p className="card__label">Clinical note</p>
              <p className="card__text">{treatment.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── ConditionPage ──────────────────────────────────────────────────────────

function ConditionPage({ condition, onBack }) {
  const [filter, setFilter] = useState('all')

  const visible = condition.treatments.filter(t => matchesFilter(t, filter))

  return (
    <div className="page condition-page">
      <button className="back-btn" onClick={onBack}>
        &larr; Back
      </button>

      <div className="condition-hero">
        <h2 className="condition-hero__name">{condition.name}</h2>
        <p className="condition-hero__count">
          {condition.treatments.length} treatment options
        </p>
      </div>

      <div className="filter-bar">
        {FILTERS.map(f => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'filter-btn--active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">No treatments match this filter.</div>
      ) : (
        <div className="treatment-list">
          {visible.map((t, i) => (
            <TreatmentCard key={i} treatment={t} />
          ))}
        </div>
      )}
    </div>
  )
}

// ── HomePage ───────────────────────────────────────────────────────────────

function HomePage({ onSelect }) {
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? conditions.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    : null

  return (
    <div className="page home-page">
      <header className="home-header">
        <h1 className="home-header__title">Treatment Explorer</h1>
        <p className="home-header__subtitle">Evidence-based treatment options by condition</p>
      </header>

      <div className="search-wrap">
        <SearchIcon />
        <input
          className="search-input"
          type="text"
          placeholder="Search — e.g. Anxiety, GERD, Migraine"
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
        {query && (
          <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
            &times;
          </button>
        )}
      </div>

      {filtered !== null ? (
        filtered.length === 0 ? (
          <div className="empty-state">No conditions match &ldquo;{query}&rdquo;</div>
        ) : (
          <div className="condition-list">
            {filtered.map(c => (
              <button key={c.id} className="condition-card" onClick={() => onSelect(c)}>
                <span className="condition-card__name">{c.name}</span>
                <span className="condition-card__count">{c.treatments.length} treatments</span>
                <span className="condition-card__arrow">&rarr;</span>
              </button>
            ))}
          </div>
        )
      ) : (
        SPECIALTIES.map(specialty => {
          const sConditions = specialty.ids
            .map(id => conditions.find(c => c.id === id))
            .filter(Boolean)
          return (
            <div key={specialty.key} className="specialty-section">
              <p className="specialty-label">{specialty.label}</p>
              <div className="condition-list">
                {sConditions.map(c => (
                  <button key={c.id} className="condition-card" onClick={() => onSelect(c)}>
                    <span className="condition-card__name">{c.name}</span>
                    <span className="condition-card__count">{c.treatments.length} treatments</span>
                    <span className="condition-card__arrow">&rarr;</span>
                  </button>
                ))}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

// ── App (root) ─────────────────────────────────────────────────────────────

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="app">
      <main className="main">
        {selected ? (
          <ConditionPage condition={selected} onBack={() => setSelected(null)} />
        ) : (
          <HomePage onSelect={setSelected} />
        )}
      </main>

      <footer className="disclaimer">
        For educational purposes only — not medical advice.
      </footer>
    </div>
  )
}
