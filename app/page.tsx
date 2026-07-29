const models = [
  {
    tag: "Металлургия",
    title: "Температура стали в ковше",
    text: "Прогноз температуры на ключевых этапах внепечной обработки и перед разливкой.",
    signal: "Прогноз в реальном времени",
  },
  {
    tag: "Качество",
    title: "Качество готовой продукции",
    text: "Раннее выявление риска отклонений по параметрам процесса и лабораторным данным.",
    signal: "Контроль до выпуска",
  },
  {
    tag: "Оборудование",
    title: "Предиктивное обслуживание",
    text: "Оценка вероятности отказа и остаточного ресурса критичных производственных узлов.",
    signal: "Снижение простоев",
  },
  {
    tag: "Энергетика",
    title: "Энергопотребление",
    text: "Прогноз нагрузки и поиск режимов с меньшими затратами без потери производительности.",
    signal: "Оптимизация режимов",
  },
];

const benefits = [
  ["01", "Быстрый старт", "Проверяем гипотезу на исторических данных до сложной интеграции."],
  ["02", "Промышленный контекст", "Учитываем технологические ограничения, а не только качество модели."],
  ["03", "Понятный эффект", "Заранее фиксируем метрику, базовый уровень и критерий успеха пилота."],
];

const steps = [
  ["01", "Формулируем задачу", "Определяем точку принятия решения и бизнес-метрику."],
  ["02", "Проверяем данные", "Оцениваем полноту, качество и доступный горизонт истории."],
  ["03", "Запускаем пилот", "Строим модель и сравниваем результат с текущим процессом."],
  ["04", "Встраиваем в контур", "Передаём прогноз туда, где им пользуется технолог или диспетчер."],
];

const plans = [
  {
    name: "Пилот",
    detail: "Проверка одной гипотезы",
    items: ["Аудит данных", "Прототип модели", "Отчёт об эффекте"],
  },
  {
    name: "Подписка",
    detail: "Готовая модель в работе",
    items: ["Регулярные прогнозы", "Мониторинг качества", "Обновление модели"],
    featured: true,
  },
  {
    name: "Enterprise",
    detail: "Комплексное внедрение",
    items: ["Несколько моделей", "Интеграция с АСУ ТП / MES", "Выделенная поддержка"],
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Core — на главную">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>CORE</span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#models">Модели</a>
          <a href="#process">Как это работает</a>
          <a href="#pricing">Форматы работы</a>
        </nav>
        <a className="button button-small" href="#contact">Запросить демо <ArrowIcon /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> ML-модели для промышленности</div>
          <h1>Решения, которые понимают <em>производство</em></h1>
          <p className="hero-lead">
            Core помогает промышленным предприятиям внедрять машинное обучение:
            от прогноза температуры стали до предотвращения отказов оборудования.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">Обсудить задачу <ArrowIcon /></a>
            <a className="button button-ghost" href="#models">Посмотреть модели <span aria-hidden="true">↓</span></a>
          </div>
          <div className="trust-row">
            <span>Работаем с вашим контуром</span>
            <span>Измеримый пилот</span>
            <span>Данные остаются у вас</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Пример прогноза температуры стали">
          <div className="visual-top">
            <div>
              <span className="visual-label">Ковш № 47 · плавка 1283</span>
              <strong>Прогноз температуры</strong>
            </div>
            <span className="live"><i /> LIVE</span>
          </div>
          <div className="temperature">
            <span>1 582</span><sup>°C</sup>
            <small>в пределах целевого диапазона</small>
          </div>
          <div className="chart" aria-hidden="true">
            <div className="chart-grid" />
            <svg viewBox="0 0 620 210" preserveAspectRatio="none">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1687ff" stopOpacity=".22" />
                  <stop offset="1" stopColor="#1687ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="area" d="M0 145 C70 125 95 140 150 115 S260 120 310 78 S420 105 475 58 S565 68 620 32 L620 210 L0 210Z" />
              <path className="line" d="M0 145 C70 125 95 140 150 115 S260 120 310 78 S420 105 475 58 S565 68 620 32" />
              <circle cx="620" cy="32" r="7" />
            </svg>
            <div className="range"><span>Целевой диапазон</span><b>1 575–1 590 °C</b></div>
          </div>
          <div className="visual-footer">
            <span><i className="dot dot-blue" /> Фактические данные</span>
            <span><i className="dot dot-pale" /> Прогноз Core</span>
            <span>Обновлено сейчас</span>
          </div>
        </div>
      </section>

      <section className="proof-strip">
        <p>От данных к рабочему решению</p>
        <div>
          <span>Исторические данные</span><b>→</b>
          <span>Модель Core</span><b>→</b>
          <span>Прогноз в процессе</span><b>→</b>
          <span>Решение технолога</span>
        </div>
      </section>

      <section className="section" id="benefits">
        <div className="section-heading">
          <div><span className="kicker">Почему Core</span><h2>ML, ориентированный<br />на производственный результат</h2></div>
          <p>Начинаем с решения и экономики процесса. Алгоритм — инструмент, а не конечная цель.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map(([num, title, text]) => (
            <article className="benefit-card" key={num}>
              <span className="card-number">{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint" id="models">
        <div className="section-heading">
          <div><span className="kicker">Каталог решений</span><h2>Модели для ключевых<br />производственных задач</h2></div>
          <p>Каждую модель адаптируем к данным, оборудованию и технологическим регламентам предприятия.</p>
        </div>
        <div className="model-grid">
          {models.map((model, index) => (
            <article className="model-card" key={model.title}>
              <div className={`model-icon icon-${index + 1}`} aria-hidden="true"><span /></div>
              <span className="model-tag">{model.tag}</span>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
              <div className="model-signal"><i /> {model.signal}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process" id="process">
        <div className="section-heading">
          <div><span className="kicker">Процесс</span><h2>От идеи до промышленного контура</h2></div>
          <p>Двигаемся короткими проверяемыми этапами. На каждом — понятный результат и решение о продолжении.</p>
        </div>
        <div className="steps">
          {steps.map(([num, title, text]) => (
            <article className="step" key={num}>
              <span>{num}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section quote-section">
        <div className="quote-card">
          <span className="kicker kicker-light">Типовой сценарий</span>
          <blockquote>«Не просто ещё одна модель, а понятный инструмент для решения в нужный момент производственного процесса»</blockquote>
          <p>Так выглядит целевой результат внедрения Core. Реальные кейсы и показатели добавим после подтверждения заказчиками.</p>
        </div>
        <div className="outcome-card">
          <span>Что оцениваем на пилоте</span>
          <ul>
            <li><b>01</b> Точность прогноза</li>
            <li><b>02</b> Время на принятие решения</li>
            <li><b>03</b> Влияние на технологическую метрику</li>
          </ul>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="section-heading">
          <div><span className="kicker">Форматы работы</span><h2>Начните с масштаба,<br />который подходит вам</h2></div>
          <p>Стоимость зависит от готовности данных, числа объектов и глубины интеграции. После диагностики фиксируем состав и бюджет.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
              {plan.featured && <span className="recommended">Рекомендуем</span>}
              <h3>{plan.name}</h3><p>{plan.detail}</p>
              <strong>По запросу</strong>
              <ul>{plan.items.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
              <a className={plan.featured ? "button" : "button button-outline"} href="#contact">Обсудить формат <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="cta" id="contact">
        <div>
          <span className="kicker kicker-light">Первый шаг</span>
          <h2>Проверим, где ML даст<br />эффект на вашем производстве</h2>
          <p>Опишите задачу — подготовим список необходимых данных и план пилота.</p>
        </div>
        <a className="button button-white" href="mailto:hello@core-ml.ru?subject=Демонстрация Core">Запросить демонстрацию <ArrowIcon /></a>
        <div className="cta-orbit" aria-hidden="true"><i /><i /><i /></div>
      </section>

      <footer>
        <a className="brand brand-footer" href="#top"><span className="brand-mark"><i /><i /><i /></span><span>CORE</span></a>
        <p>Промышленные ML-модели.<br />От данных до измеримого результата.</p>
        <div><a href="#models">Модели</a><a href="#process">Процесс</a><a href="#pricing">Форматы</a></div>
        <small>© 2026 Core. Информация на сайте носит ознакомительный характер.</small>
      </footer>
    </main>
  );
}
