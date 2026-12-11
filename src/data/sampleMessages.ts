// Deneme amaçlı örnek mesajlar. Bunlar uydurmadır, gerçek dolandırıcılık
// mesajı değildir. Bağlantılar ".example" alan adıdır, gerçekte yoktur.

export interface SampleMessage {
  label: string // Düğmede görünecek ad
  text: string // Kutuya konacak mesaj
}

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    label: 'Banka uyarısı örneği',
    text: 'Sayın müşterimiz, hesabınız askıya alınacaktır. Hemen bilgilerinizi doğrulayın: http://banka-dogrulama.example/giris',
  },
  {
    label: 'Ödül örneği',
    text: 'Tebrikler! Çekilişimizde 50.000 TL hediye çeki kazandınız. Ödülünüzü almak için son 2 saat içinde kart numaranızı gönderin.',
  },
  {
    label: 'Zararsız örnek',
    text: 'Merhaba, yarınki toplantı saat 14:00te. Sunum dosyasını sabaha kadar gönderirsen sevinirim.',
  },
]