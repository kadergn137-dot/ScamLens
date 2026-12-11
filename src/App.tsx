import { analyzeMessage } from './analysis/analyzeMessage'

console.log(
  analyzeMessage(
    'ACİL! Hesabınız kapatılacak. Hemen şifrenizi girin, tebrikler hediye kazandınız.',
  ),
)

function App() {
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
          <p className="placeholder">Mesaj giriş alanı Adım 3'te eklenecek.</p>
        </section>

        <section className="panel" aria-labelledby="result-title">
          <h2 id="result-title" className="panel-title">
            Risk işareti puanı
          </h2>
          <p className="placeholder">
            Henüz analiz yapılmadı. Analiz motoru Adım 2'de yazılacak.
          </p>
        </section>
      </main>

      <footer className="app-footer">
        <p>
          Bu araç kural tabanlı çalışır. Yapay zekâ kullanmaz, bir tehdit
          veritabanına bağlanmaz ve mesajınız tarayıcınızdan dışarı gönderilmez.
          Düşük puan, mesajın güvenli olduğu anlamına gelmez.
        </p>
      </footer>
    </div>
  );
}

export default App;
