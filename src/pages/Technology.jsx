import usePageTitle from '../hooks/usePageTitle.js'

export default function Technology() {
  usePageTitle('Технологии — ЭкоМысли')

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="page-title">
          Технологии и <span className="accent">алгоритмы</span>
        </h1>
        <div className="tech-intro">
          <p>
            Используются инновационные энергосберегающие технологии на основе цифровых двойников с
            применением разработанных эффективных оптимизационных алгоритмов и стоимостных
            аппроксимирующих функций.
          </p>
        </div>
        <div className="tech-advantages">
          <h3>Ключевые преимущества</h3>
          <ul>
            <li>Высокий уровень точности и оперативность исполнения</li>
            <li>Ориентация на экологические стандарты</li>
            <li>Лучшее и комплексное решение за меньшее время</li>
            <li>Технологическая независимость (импортозамещение)</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
