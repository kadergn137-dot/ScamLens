// Bir kuralın kimliği. Sadece bu beş değerden biri olabilir.
export type RuleId =
  | 'urgency'
  | 'account-threat'
  | 'fake-reward'
  | 'personal-info'
  | 'suspicious-link'

// Bir kural eşleşince ortaya çıkan "işaret".
export interface Signal {
  ruleId: RuleId
  title: string // Ekranda görünecek başlık
  weight: number // Bu işaretin puana katkısı
  matches: string[] // Mesajda bulunan ifadeler (orijinal yazımıyla)
}

// Analizin sonucu.
export interface AnalysisResult {
  score: number // 0 ile 100 arası "risk işareti puanı"
  signals: Signal[] // Bulunan işaretler
}