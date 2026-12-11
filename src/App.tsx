import { useState } from 'react'
import { analyzeMessage } from './analysis/analyzeMessage'
import type { AnalysisResult } from './analysis/types'
import MessageInput from './components/MessageInput'
import { SAMPLE_MESSAGES } from './data/sampleMessages'

function App() {
  // Kutudaki metin
  const [text, setText] = useState('')
  // Analiz sonucu. Henüz analiz yapılmadıysa null.
  const [result, setResult] = useState<AnalysisResult | null>(null)

  function handleAnalyze() {
    if (text.trim() === '') {
      setResult(null)
      return
    }
    setResult(analyzeMessage(text))
  }

  function handleClear() {
    setText('')
    setResult(null)
  }

  function handlePickSample(sampleText: string) {
    setText(sampleText)
    setResult(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="logo">
          Scam<span className="logo-accent">Lens</span>
        </h1>
        <p className="tagline">
          Şüpheli mesajlardaki risk işaretlerini kural tabanlı olarak bulur.
        </p>
      </header>

      <main className="layout">
        <section className="panel" aria-labelledby="input-title">
          <h2 id="input-title" className="panel-title">
            Mesaj
          </h2>
          <MessageInput
            value={text}
            onChange={setText}
            onAnalyze={handleAnalyze}
            onClear={handleClear}
            samples={SAMPLE_MESSAGES}
            onPickSample={handlePickSample}
          />
        </section>

        <section className="panel" aria-labelledby="result-title">
          <h2 id="result-title" className="panel-title">
            Risk işareti puanı
          </h2>

          {result === null ? (
            <p className="placeholder">
              Henüz analiz yapılmadı. Bir mesaj yapıştırıp «Analiz et»
              düğmesine basın.
            </p>
          ) : (
            <div className="result-simple">
              <p className="score-text">{result.score} / 100</p>

              {result.signals.length === 0 ? (
                <p className="placeholder">
                  Bu kurallarla hiçbir işaret bulunamadı. Bu, mesajın güvenli
                  olduğu anlamına gelmez.
                </p>
              ) : (
                <ul className="signal-simple">
                  {result.signals.map((s) => (
                    <li key={s.ruleId}>
                      <strong>{s.title}</strong> (+{s.weight})
                      <br />
                      Bulunan: {s.matches.join(', ')}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>
          Bu araç kural tabanlı çalışır. Yapay zekâ kullanmaz, bir tehdit
          veritabanına bağlanmaz ve mesajınız tarayıcınızdan dışarı
          gönderilmez. Düşük puan, mesajın güvenli olduğu anlamına gelmez.
        </p>
      </footer>
    </div>
  )
}

export default App