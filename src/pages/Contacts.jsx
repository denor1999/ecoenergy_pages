import usePageTitle from '../hooks/usePageTitle.js'

export default function Contacts() {
  usePageTitle('Контакты — ЭкоМысли')

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="page-title">Контакты</h1>
        <div className="contacts-grid">
          <div className="contacts-info">
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h4>Телефон</h4>
                <a href="tel:+79120135233">8-912-013-52-33</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:tolik.stepanov.2005@gmail.com">tolik.stepanov.2005@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🏛</span>
              <div>
                <h4>Юридический адрес</h4>
                <p>
                  426073, Удмуртская Республика, Завьяловский район, с. Первомайский, ул. Весенняя,
                  д. 6, кв. 407
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
