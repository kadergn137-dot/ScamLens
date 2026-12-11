import type { SampleMessage } from '../data/sampleMessages'

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onAnalyze: () => void
  onClear: () => void
  samples: SampleMessage[]
  onPickSample: (text: string) => void
}

function MessageInput({
  value,
  onChange,
  onAnalyze,
  onClear,
  samples,
  onPickSample,
}: MessageInputProps) {
  return (
    <div className="message-input">
      <label htmlFor="message-text" className="field-label">
        Şüpheli SMS veya e-posta metnini buraya yapıştırın
      </label>

      <textarea
        id="message-text"
        className="textarea"
        rows={9}
        maxLength={5000}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Mesaj metni ve varsa bağlantılar..."
      />

      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={onAnalyze}>
          Analiz et
        </button>
        <button type="button" className="btn" onClick={onClear}>
          Temizle
        </button>
      </div>

      <p className="samples-title">Deneme için örnek mesaj (uydurma):</p>
      <div className="button-row">
        {samples.map((s) => (
          <button
            key={s.label}
            type="button"
            className="btn btn-small"
            onClick={() => onPickSample(s.text)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <p className="hint">
        Mesajınız yalnızca bu tarayıcıda işlenir, hiçbir yere gönderilmez.
        Bağlantılar açılmaz.
      </p>
    </div>
  )
}

export default MessageInput