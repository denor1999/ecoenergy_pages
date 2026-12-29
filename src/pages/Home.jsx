import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

const metrics = [
  { target: 37.4, integer: false, label: '↓ снижение затрат на топливо' },
  { target: 41, integer: true, label: '↑ рост годовой прибыли' },
  { target: 22, integer: true, label: '↓ снижение выбросов CO₂' },
]

function formatValue(value, integer) {
  return integer ? String(Math.round(value)) : Number(value).toFixed(1)
}

function animateNumber(el, target, integer) {
  const duration = 1500
  const startTime = performance.now()

  function setText(value) {
    el.textContent = formatValue(value, integer)
    const span = document.createElement('span')
    span.className = 'percent'
    span.textContent = '%'
    el.appendChild(span)
  }

  function update(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    setText(eased * target)
    if (progress < 1) {
      requestAnimationFrame(update)
    } else {
      setText(target)
    }
  }

  requestAnimationFrame(update)
}

export default function Home() {
  usePageTitle('ЭкоМысли — Цифровой пинч-анализ')
  const metricsRef = useRef(null)
  const numbersRef = useRef([])

  useEffect(() => {
    const container = metricsRef.current
    if (!container) return

    let animated = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (animated) return
        if (entries.some((entry) => entry.isIntersecting)) {
          animated = true
          numbersRef.current.forEach((el, index) => {
            if (!el) return
            const metric = metrics[index]
            animateNumber(el, metric.target, metric.integer)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-left">
            <h1>
              Цифровая среда <br />
              <span className="highlight">пинч-анализа</span>
            </h1>
            <p className="hero-sub">
              Достижение устойчивости через повышение энергоэффективности и экологической чистоты
              производственных операций
            </p>

            <div className="hero-metrics" ref={metricsRef}>
              {metrics.map((metric, index) => (
                <div className="metric-item" key={metric.label}>
                  <span
                    className="metric-number"
                    ref={(el) => {
                      numbersRef.current[index] = el
                    }}
                  >
                    0<span className="percent">%</span>
                  </span>
                  <span className="metric-label">{metric.label}</span>
                </div>
              ))}
            </div>

            <Link to="/cases" className="hero-btn">
              Смотреть кейсы →
            </Link>
          </div>

          <div className="hero-right">
            <div className="hero-right-inner">
              <span className="big-icon">⚡</span>
              <span className="label">Energyline</span>
              <div className="title">Цифровой двойник</div>
              <div className="desc">
                Многопериодная оптимизация
                <br />
                пароэнергетической инфраструктуры
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="problem-section" id="problem">
        <div className="container">
          <h2 className="section-title">
            Решаемая <span className="accent">проблема</span>
          </h2>
          <div className="problem-grid">
            <div className="problem-card">
              <h4>⛽ Энергозатраты</h4>
              <p>Нерациональное использование энергии в технологических системах</p>
              <span className="stat">Экономия 30–40%</span>
            </div>
            <div className="problem-card">
              <h4>🌱 Экология</h4>
              <p>Высокий уровень выбросов загрязняющих веществ</p>
              <span className="stat">Снижение на 22%</span>
            </div>
            <div className="problem-card">
              <h4>💻 Цифровизация</h4>
              <p>Недостаточное применение современных цифровых технологий проектирования</p>
              <span className="stat">Цифровые двойники</span>
            </div>
            <div className="problem-card">
              <h4>📊 Оптимизация</h4>
              <p>Необходимость снижения себестоимости продукта</p>
              <span className="stat">Экономия 10–17%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grant-section">
        <div className="container">
          <p className="grant-text">
            Проект реализован при поддержке Фонда содействия инновациям в рамках программы
            «Студенческий стартап» мероприятия «Платформа университетского технологического
            предпринимательства» федерального проекта «Технологии»
          </p>
          <div className="grant-logos">
            <img
              src="/images/logo-platform.png"
              alt="Платформа университетского технологического предпринимательства"
            />
            <img
              src="/images/logo-fasie.png?v=5"
              alt="Фонд содействия инновациям"
            />
          </div>
        </div>
      </section>
    </>
  )
}
