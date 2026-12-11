interface RiskGaugeProps {
    score: number
  }
  
  // Puana göre etiket ve renk sınıfı seçer.
  // "Güvenli" ya da "tehlikeli" demiyoruz, sadece işaret sayısını anlatıyoruz.
  function getLevel(score: number): { label: string; className: string } {
    if (score === 0) return { label: 'İşaret bulunamadı', className: 'level-none' }
    if (score < 30) return { label: 'Az sayıda işaret', className: 'level-low' }
    if (score < 60) return { label: 'Orta düzeyde işaret', className: 'level-mid' }
    return { label: 'Çok sayıda işaret', className: 'level-high' }
  }
  
  function RiskGauge({ score }: RiskGaugeProps) {
    const level = getLevel(score)
  
    return (
      <div className="gauge">
        <div className="gauge-head">
          <span className="gauge-score">
            {score}
            <span className="gauge-max"> / 100</span>
          </span>
          <span className={`gauge-level ${level.className}`}>{level.label}</span>
        </div>
  
        <div
          className="gauge-track"
          role="meter"
          aria-label="Risk işareti puanı"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score}
        >
          <div
            className={`gauge-fill ${level.className}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    )
  }
  
  export default RiskGauge