function Advice() {
    return (
      <div className="advice">
        <h3 className="advice-title">Ne yapmalısınız?</h3>
        <ul className="advice-list">
          <li>Mesajdaki bağlantılara tıklamayın, ekleri açmayın.</li>
          <li>
            Şifre, kart bilgisi veya doğrulama kodunu mesaja yanıt olarak
            paylaşmayın.
          </li>
          <li>
            İlgili kurumla, mesajdaki numara ya da bağlantı yerine kendi
            bildiğiniz resmî uygulama veya telefon numarası üzerinden iletişime
            geçin.
          </li>
          <li>Emin değilseniz önce güvendiğiniz birine danışın.</li>
        </ul>
        <p className="advice-note">
          Düşük puan, mesajın güvenli olduğu anlamına gelmez. Bu araç yalnızca
          belirli kalıpları arar.
        </p>
      </div>
    )
  }
  
  export default Advice