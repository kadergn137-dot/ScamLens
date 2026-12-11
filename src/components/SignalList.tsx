import type { Signal } from '../analysis/types'

interface SignalListProps {
  signals: Signal[]
}

function SignalList({ signals }: SignalListProps) {
  if (signals.length === 0) {
    return (
      <p className="placeholder">
        Bu kurallarla hiçbir işaret bulunamadı. Bu, mesajın güvenli olduğu
        anlamına gelmez.
      </p>
    )
  }

  return (
    <ul className="signal-list">
      {signals.map((s) => (
        <li key={s.ruleId} className="signal-card">
          <div className="signal-head">
            <h3 className="signal-title">{s.title}</h3>
            <span className="signal-weight">+{s.weight}</span>
          </div>
          <p className="signal-label">Mesajda bulunan ifadeler:</p>
          <ul className="chips">
            {s.matches.map((m) => (
              <li key={m} className="chip">
                {m}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

export default SignalList