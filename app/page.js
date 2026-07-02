"use client";

import { useEffect, useState } from "react";

const asset = (name) => `/assets/${name}`;

const services = [
  {
    title: "基礎沐浴清潔",
    text: "依照毛孩膚況選用溫和洗劑，包含梳理、洗澡、吹整與耳眼周圍清潔，讓日常保養更安心。",
    paths: ["M7 11h10", "M8 7h8", "M9 3h6", "M6 11l1 8h10l1-8", "M9 15h.01", "M12 16h.01", "M15 15h.01"],
  },
  {
    title: "造型修剪",
    text: "從臉型、毛流到生活習慣一起評估，修出好整理又有精神的專屬造型。",
    paths: ["M4 20l7-7", "M14 10l6-6", "M15 5l4 4", "M5 14l5 5", "M12 12l-2 2"],
  },
  {
    title: "皮膚照護",
    text: "針對敏感、乾燥或換季不適的毛孩，搭配低刺激清潔與細緻吹整，減少拉扯與負擔。",
    paths: ["M12 22s7-4.2 7-11a7 7 0 0 0-14 0c0 6.8 7 11 7 11z", "M9 11l2 2 4-4"],
  },
  {
    title: "接送與安置",
    text: "提供預約接送與短暫安置服務，讓忙碌飼主也能放心安排毛孩的美容時段。",
    paths: ["M5 17h14", "M7 17l1.5-8h7L17 17", "M9 9V6a3 3 0 0 1 6 0v3", "M8 21h.01", "M16 21h.01"],
  },
];

const slides = [
  {
    image: "interior-reception.png",
    label: "Reception Lounge",
    title: "溫暖接待區",
    text: "明亮舒適的等待空間，讓毛孩進門後先放鬆情緒，也方便飼主了解當日照護流程。",
  },
  {
    image: "interior-bathing.png",
    label: "Bathing Spa",
    title: "專業洗護區",
    text: "使用穩定水溫與防滑設備，搭配一對一洗護節奏，降低緊張感並提升清潔品質。",
  },
  {
    image: "interior-grooming.png",
    label: "Styling Studio",
    title: "精修美容區",
    text: "安靜明亮的修剪環境，美容師能仔細觀察毛流與體態，完成自然俐落的造型。",
  },
];

const prices = [
  {
    label: "日常保養",
    title: "基礎洗澡",
    amount: "$699",
    featured: false,
    checks: ["溫和清潔與吹整", "耳朵與腳底基礎整理", "適合定期保養毛孩"],
  },
  {
    label: "人氣推薦",
    title: "完整美容套組",
    amount: "$1,299",
    featured: true,
    checks: ["基礎沐浴全套服務", "臉部、身體與四肢修剪", "美容後照護建議回饋"],
  },
  {
    label: "敏感照護",
    title: "皮膚舒緩洗護",
    amount: "$1,599",
    featured: false,
    checks: ["膚況與毛況初步評估", "低刺激洗護與細緻吹整", "適合換季或敏感毛孩"],
  },
];

const steps = [
  ["線上預約", "留下飼主、毛孩與希望服務項目，我們會協助確認可預約時段。"],
  ["到店評估", "美容師會先了解毛孩個性、毛況與皮膚狀態，再安排合適流程。"],
  ["一對一洗護", "全程由專人照看，依照毛孩節奏完成清潔、吹整與修剪。"],
  ["回家照護", "完成後提供整理重點與日常保養提醒，讓漂亮狀態維持更久。"],
];

const reviews = [
  {
    name: "林小姐",
    pet: "貴賓犬 / 完整美容套組",
    quote: "第一次看到我家狗狗洗完澡還這麼放鬆，毛也吹得很蓬鬆漂亮。",
    detail: "美容師很細心，會先問狗狗怕什麼，也會提醒回家後怎麼梳毛，整體很放心。",
  },
  {
    name: "陳先生",
    pet: "長毛貓 / 基礎洗澡",
    quote: "環境乾淨明亮，貓咪剪完指甲和洗澡都沒有太緊張，下次還會再預約。",
    detail: "全程都有照顧到貓咪情緒，不會硬拉硬吹，接回家後狀態很穩定。",
  },
  {
    name: "阿布爸爸",
    pet: "柴犬 / 皮膚舒緩洗護",
    quote: "阿布很怕吹風，但這裡節奏很溫柔，接回來時精神很好，身上味道也很清爽。",
    detail: "以前洗澡都要抗拒很久，這次店員傳照片更新狀況，整個等待過程安心很多。",
  },
  {
    name: "Nana",
    pet: "長毛貓 / 除廢毛整理",
    quote: "貓咪容易緊張，美容師沒有硬來，慢慢安撫後才開始整理，成果比預期自然。",
    detail: "打結的地方有先溝通處理方式，沒有突然剃太短，回家後毛流也很好整理。",
  },
  {
    name: "可樂姐姐",
    pet: "柯基 / 日常保養",
    quote: "預約制不會擁擠，可樂洗完皮膚沒有泛紅，香味也不刺鼻。",
    detail: "每次都會記錄可樂的習慣和敏感部位，服務很穩定，已經固定回訪半年。",
  },
  {
    name: "Lulu 媽",
    pet: "馬爾濟斯 / 造型修剪",
    quote: "造型剪得很有精神，臉部線條乾淨可愛，拍照給朋友看大家都問是哪一家。",
    detail: "美容師會依照毛量調整造型，不是套版修剪，Lulu 看起來舒服又漂亮。",
  },
];

function Icon({ paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

function EnvironmentCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (event.key === "ArrowRight") showSlide(activeIndex + 1);
  };

  return (
    <div className="environment-carousel" data-carousel tabIndex="0" aria-label="店內環境輪播" onKeyDown={onKeyDown}>
      <div className="environment-track">
        {slides.map((slide, index) => (
          <article className={`environment-slide${index === activeIndex ? " is-active" : ""}`} data-slide key={slide.image}>
            <img src={asset(slide.image)} alt={slide.title} />
            <div className="environment-caption">
              <span>{slide.label}</span>
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
            </div>
          </article>
        ))}
      </div>
      <button className="carousel-control prev" type="button" data-carousel-prev aria-label="上一張" onClick={() => showSlide(activeIndex - 1)}>
        &lsaquo;
      </button>
      <button className="carousel-control next" type="button" data-carousel-next aria-label="下一張" onClick={() => showSlide(activeIndex + 1)}>
        &rsaquo;
      </button>
      <div className="carousel-dots" aria-label="選擇店內環境照片">
        {slides.map((slide, index) => (
          <button
            className={index === activeIndex ? "is-active" : ""}
            type="button"
            data-carousel-dot
            aria-label={`顯示${slide.title}`}
            key={slide.image}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showReview = (index) => {
    setActiveIndex((index + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reviews.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, []);

  const activeReview = reviews[activeIndex];

  return (
    <div className="reviews">
      <article className="card quote">
        <span className="review-kicker">Customer Stories</span>
        <blockquote>{activeReview.quote}</blockquote>
        <p>{activeReview.detail}</p>
      </article>
      <div className="review-carousel" aria-roledescription="carousel" aria-label="客戶評價輪播">
        <div className="review-window">
          <div className="review-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {reviews.map((review) => (
              <article className="card mini-review" key={review.name}>
                <div className="stars" aria-label="五星評價">
                  ★★★★★
                </div>
                <p>{review.quote}</p>
                <strong>{review.name}</strong>
                <span>{review.pet}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="review-actions">
          <button type="button" aria-label="上一則評價" onClick={() => showReview(activeIndex - 1)}>
            &lsaquo;
          </button>
          <div className="review-dots" aria-label="選擇評價">
            {reviews.map((review, index) => (
              <button
                className={index === activeIndex ? "is-active" : ""}
                type="button"
                aria-label={`查看${review.name}的評價`}
                key={review.name}
                onClick={() => showReview(index)}
              />
            ))}
          </div>
          <button type="button" aria-label="下一則評價" onClick={() => showReview(activeIndex + 1)}>
            &rsaquo;
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主要導覽">
          <a className="brand" href="#top" aria-label="回到首頁">
            <span className="brand-mark">P</span>
            <span>暖掌 Pet Spa</span>
          </a>
          <div className="nav-links">
            <a href="#services">服務</a>
            <a href="#environment">環境</a>
            <a href="#prices">價格</a>
            <a href="#process">流程</a>
            <a href="#reviews">評價</a>
          </div>
          <a className="btn btn-primary" href="#booking">
            立即預約
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="暖掌 Pet Spa 首頁形象">
          <img src={asset("hero-pet-grooming.png")} alt="寵物美容師照護毛孩" />
          <div className="hero-content">
            <div className="hero-copy">
              <span className="eyebrow">Pet Grooming Studio</span>
              <h1>讓每一次洗澡，都像被溫柔照顧。</h1>
              <p>暖掌 Pet Spa 專為貓狗打造舒適、低壓的一對一美容體驗。從清潔、修剪到皮膚照護，我們用細心節奏陪毛孩完成每一步。</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#booking">
                  預約美容
                </a>
                <a className="btn btn-secondary" href="#prices">
                  查看價格
                </a>
              </div>
              <div className="hero-stats" aria-label="店家特色數據">
                <div className="stat">
                  <strong>4.9</strong>
                  <span>Google 評價</span>
                </div>
                <div className="stat">
                  <strong>40+</strong>
                  <span>服務犬貓品種</span>
                </div>
                <div className="stat">
                  <strong>1:1</strong>
                  <span>專人美容照護</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>從日常清潔到造型照護，替毛孩安排剛剛好的服務。</h2>
              <p>每一次美容前都會先了解毛孩狀態，再依照個性、毛量與膚況調整流程，讓照護更舒服也更有效率。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="card service" key={service.title}>
                  <span className="icon" aria-hidden="true">
                    <Icon paths={service.paths} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="environment">
          <div className="wrap">
            <div className="section-head">
              <h2>明亮乾淨的美容環境</h2>
              <p>從接待、洗護到造型修剪，每個區域都以安全、防滑與安定感為優先，讓毛孩能慢慢適應。</p>
            </div>
            <EnvironmentCarousel />
          </div>
        </section>

        <section className="section" id="prices">
          <div className="wrap">
            <div className="section-head">
              <h2>透明價格，依照需求選擇合適方案。</h2>
              <p>價格會依體型、毛量、打結程度與特殊照護需求微調，實際服務前會先與飼主確認。</p>
            </div>
            <div className="prices">
              {prices.map((price) => (
                <article className={`card price${price.featured ? " featured" : ""}`} key={price.amount}>
                  <span className="price-label">{price.label}</span>
                  <h3>{price.title}</h3>
                  <div className="amount">
                    <strong>{price.amount}</strong>
                    <span>起</span>
                  </div>
                  <ul className="checks">
                    {price.checks.map((check) => (
                      <li key={check}>{check}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap">
            <div className="section-head">
              <h2>四個步驟，完成安心美容體驗。</h2>
              <p>從預約到回家照護，我們把流程說清楚，讓飼主放心，也讓毛孩不用匆忙適應。</p>
            </div>
            <div className="process">
              {steps.map(([title, text]) => (
                <article className="card step" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="reviews">
          <div className="wrap">
            <ReviewsCarousel />
          </div>
        </section>

        <section className="section" id="booking">
          <div className="wrap booking">
            <aside className="card contact-panel">
              <span className="eyebrow">Book Now</span>
              <h2>留下毛孩資料，我們協助安排最適合的時段。</h2>
              <p>可透過表單或 LINE 預約。若毛孩有皮膚狀況、容易緊張或曾有美容經驗不佳，也歡迎先告訴我們。</p>
              <div className="contact-lines">
                <div className="contact-line">
                  <span aria-hidden="true">電</span>
                  <span>
                    <strong>預約專線</strong>營業時間內可來電確認時段
                  </span>
                </div>
                <div className="contact-line">
                  <span aria-hidden="true">址</span>
                  <span>
                    <strong>台北市大安區暖心路 85 號</strong>近捷運站，步行約 5 分鐘
                  </span>
                </div>
                <div className="contact-line">
                  <span aria-hidden="true">LINE</span>
                  <span>
                    <strong>@warmpawspa</strong>加入後可傳送毛孩照片與需求
                  </span>
                </div>
              </div>
              <figure className="store-map">
                <img src={asset("store-map-ai.png")} alt="暖掌 Pet Spa 店址地圖" />
                <figcaption>店址示意：台北市大安區暖心路 85 號，建議預約前再次確認交通資訊。</figcaption>
              </figure>
            </aside>
            <form className="card form">
              <div className="fields">
                <label>
                  飼主姓名
                  <input type="text" name="owner" placeholder="王小美" autoComplete="name" />
                </label>
                <label>
                  聯絡電話
                  <input type="tel" name="phone" placeholder="0912-345-678" autoComplete="tel" />
                </label>
                <label>
                  毛孩名字
                  <input type="text" name="pet" placeholder="布丁" />
                </label>
                <label>
                  毛孩類型
                  <select name="type" defaultValue="小型犬">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>貓咪</option>
                    <option>其他</option>
                  </select>
                </label>
                <label>
                  服務項目
                  <select name="service" defaultValue="完整美容套組">
                    <option>完整美容套組</option>
                    <option>基礎洗澡</option>
                    <option>皮膚舒緩洗護</option>
                    <option>接送與安置諮詢</option>
                  </select>
                </label>
                <label>
                  預約日期
                  <input type="date" name="date" />
                </label>
                <label>
                  期望到店時間
                  <input type="time" name="arrivalTime" />
                </label>
                <label className="full">
                  備註
                  <textarea name="note" placeholder="可填寫毛孩個性、皮膚狀況、打結情形或希望修剪的造型。" />
                </label>
              </div>
              <button className="btn btn-primary" type="button">
                送出預約需求
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <span>© 2026 暖掌 Pet Spa. All rights reserved.</span>
          <span>寵物美容、洗護、造型修剪與皮膚照護服務。</span>
        </div>
      </footer>
    </>
  );
}
