import { RULES } from './rules'
import type { AnalysisResult, Signal } from './types'

// Metni Türkçe kurallarına göre küçültür.
// "I" -> "ı", "İ" -> "i" doğru çevrilir.
function normalize(text: string): string {
  return text.toLocaleLowerCase('tr-TR')
}

export function analyzeMessage(text: string): AnalysisResult {
  const original = text
  const lowered = normalize(text)

  const signals: Signal[] = []

  for (const rule of RULES) {
    const matches: string[] = []

    for (const pattern of rule.patterns) {
      // matchAll, kalıbın bulunduğu her yeri verir.
      for (const m of lowered.matchAll(pattern)) {
        const start = m.index ?? 0
        // Orijinal metinden aynı konumdaki parçayı al.
        matches.push(original.slice(start, start + m[0].length))
      }
    }

    // Aynı ifade tekrar ederse bir kez göster.
    const unique = [...new Set(matches)]

    if (unique.length > 0) {
      signals.push({
        ruleId: rule.id,
        title: rule.title,
        weight: rule.weight,
        matches: unique,
      })
    }
  }

  // Her kural en fazla bir kez puan verir. Toplam 100'ü geçmez.
  const total = signals.reduce((sum, s) => sum + s.weight, 0)
  const score = Math.min(100, total)

  return { score, signals }
}