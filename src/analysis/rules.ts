import type { RuleId } from './types'

// Bir kuralın tanımı. Mantık yok, sadece veri var.
export interface Rule {
  id: RuleId
  title: string
  weight: number
  patterns: RegExp[] // Aranacak kalıplar
}

// Not: Kalıplar küçük harfle yazılır. Metin de küçültülerek aranır.
// "i" bayrağı kullanmıyoruz çünkü Türkçe i/ı sorununu kendimiz çözüyoruz.
export const RULES: Rule[] = [
  {
    id: 'urgency',
    title: 'Aciliyet baskısı',
    weight: 20,
    patterns: [
      /acil(en)?/g,
      /hemen/g,
      /son\s+(\d+\s+)?(saat|gün|dakika)/g,
      /süre(niz)?\s+(doluyor|bitiyor)/g,
      /derhal/g,
      /bugün\s+son/g,
    ],
  },
  {
    id: 'account-threat',
    title: 'Hesap kapatma / engelleme tehdidi',
    weight: 25,
    patterns: [
      /hesab(ınız|iniz|ın)\s+(kapat|askıya|engel|dondur|bloke)\w*/g,
      /(kapatıl|askıya\s+alın|engellen|dondurul|bloke\s+edil)\w*/g,
      /erişim(iniz)?\s+(kısıtlan|engellen)\w*/g,
    ],
  },
  {
    id: 'fake-reward',
    title: 'Sahte ödül / kazanç vaadi',
    weight: 20,
    patterns: [
      /tebrikler/g,
      /kazandınız/g,
      /hediye/g,
      /çekiliş/g,
      /ödül(ünüz)?/g,
      /ücretsiz\s+\w+/g,
    ],
  },
  {
    id: 'personal-info',
    title: 'Kişisel bilgi isteme',
    weight: 30,
    patterns: [
      /şifre(nizi|niz)?/g,
      /kart\s+(bilgi|numara)\w*/g,
      /cvv/g,
      /tc\s*kimlik/g,
      /doğrulama\s+kodu(nuzu)?/g,
      /bilgilerinizi\s+(girin|güncelleyin|doğrulayın)/g,
    ],
  },
  {
    id: 'suspicious-link',
    title: 'Şüpheli bağlantı',
    weight: 25,
    patterns: [], // Adım 4'te urlAnalysis.ts ile doldurulacak
  },
]