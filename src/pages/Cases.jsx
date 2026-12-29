import usePageTitle from '../hooks/usePageTitle.js'

export default function Cases() {
  usePageTitle('Кейсы — ЭкоЗнерджи')

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="page-title">
          Наши <span className="accent">кейсы</span>
        </h1>
        <div className="cases-grid">
          <div className="case-card">
            <div className="case-year">2021</div>
            <h3>Пинч-анализ производства дегидрирования пропана</h3>
            <p className="case-client">ООО «ЗапСибНефтехим»</p>
            <div className="case-results">
              <span className="result-item">↓ Снижение энергозатрат на 15%</span>
              <span className="result-item">↑ Повышение эффективности теплообмена</span>
            </div>
          </div>
          <div className="case-card">
            <div className="case-year">2021–2022</div>
            <h3>Пинч-анализ системы теплообмена установки получения масляных альдегидов</h3>
            <p className="case-client">АО «СИБУР-Химпром»</p>
            <div className="case-results">
              <span className="result-item">↓ Снижение потребления пара на 20%</span>
              <span className="result-item">↑ Оптимизация пароутилитной системы</span>
            </div>
          </div>
        </div>
        <div className="cases-total">
          <p className="total-stat">Снижение уровня выбросов загрязняющих веществ</p>
          <span className="big-number">18–25%</span>
        </div>
      </div>
    </section>
  )
}
