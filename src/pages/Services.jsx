import usePageTitle from '../hooks/usePageTitle.js'

export default function Services() {
  usePageTitle('Услуги — ЭкоМысли')

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="page-title">
          Наши <span className="accent">услуги</span>
        </h1>
        <div className="services-grid">
          <div className="service-card">
            <h3>🔬 Пинч-анализ теплообменных сетей</h3>
            <p>Комплексный анализ и оптимизация теплообменных систем промышленных предприятий.</p>
            <span className="service-effect">Экономия 10–17%</span>
          </div>
          <div className="service-card">
            <h3>⚡&nbsp;Многопериодная оптимизация</h3>
            <p>
              Оптимизация пароэнергетической инфраструктуры с учетом сезонных и технологических
              колебаний.
            </p>
            <span className="service-effect">Экономия до 35%</span>
          </div>
          <div className="service-card">
            <h3>💻 Цифровые двойники</h3>
            <p>Построение высокоточных цифровых моделей технологических установок.</p>
            <span className="service-effect">Повышение эффективности на 30–40%</span>
          </div>
          <div className="service-card">
            <h3>📈 Энергоаудит</h3>
            <p>Комплексное обследование энергопотребления предприятия с выработкой рекомендаций.</p>
            <span className="service-effect">Снижение затрат на 25–30%</span>
          </div>
        </div>
        <div className="service-total">
          <h3>Совокупный экономический эффект</h3>
          <p className="big-number">до 35%</p>
          <p className="small-note">за счет оптимальной организации пароутилитной системы</p>
        </div>
      </div>
    </section>
  )
}
