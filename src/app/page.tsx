"use client";

import { FormEvent, useEffect, useState } from "react";

const services = [
  ["浴", "基础沐浴", "温水冲洗、专用浴液、吹干梳顺、耳眼清洁、足底护理一次完成。"],
  ["剪", "造型修剪", "按犬种、毛量和季节设计造型，圆脸、短身、赛级风格都可沟通。"],
  ["护", "皮毛养护", "针对打结、干燥、掉毛、毛躁提供护毛素、开结和深层滋养。"],
  ["接", "到店接送", "附近 3 公里可预约接送，洗护完成后发送照片和护理建议。"],
] as const;

const environmentSlides = [
  {
    label: "接待休息区",
    image: "/assets/environment-reception.png",
    alt: "新加坡高端宠物洗护店的接待休息区，带弧形前台、绿植和产品陈列",
    text: "弧形前台、热带绿植和等候沙发，让到店第一步就更安静舒适。",
  },
  {
    label: "洗浴水疗区",
    image: "/assets/environment-bath.png",
    alt: "高端宠物洗护店的洗浴水疗区，配有抬高浴缸、玻璃隔断和整洁毛巾柜",
    text: "抬高浴缸、防滑地面和独立洗护台，兼顾清洁效率与宠物安全感。",
  },
  {
    label: "造型美容区",
    image: "/assets/environment-styling.png",
    alt: "高端宠物洗护店的造型美容区，带美容台、工具收纳和明亮自然光",
    text: "可升降美容台、整洁工具墙和柔和照明，方便精细修剪和皮毛检查。",
  },
] as const;

const steps = [
  ["到店评估", "记录宠物体重、皮肤状态、毛结位置和性格，确认是否适合当天洗护。"],
  ["分区洗护", "猫狗独立时段，工具一宠一消毒，降低交叉气味和等待压力。"],
  ["吹干梳理", "低噪音设备配合手工梳理，重点检查耳朵、脚垫、尾根和腋下。"],
  ["护理反馈", "离店前提供照片、皮毛建议和下次护理间隔，方便主人在家继续照顾。"],
] as const;

const prices = [
  {
    title: "小型犬基础洗护",
    text: "适合泰迪、比熊、博美、约克夏等。",
    price: "¥98",
    items: ["温和沐浴与吹干", "耳眼清洁", "脚底毛与指甲修整"],
    button: "预约此项",
    featured: false,
  },
  {
    title: "全套美容造型",
    text: "基础洗护加全身修剪，适合定期造型。",
    price: "¥198",
    items: ["基础洗护全流程", "造型沟通与修剪", "毛发柔顺护理"],
    button: "推荐预约",
    featured: true,
  },
  {
    title: "猫咪安心洗护",
    text: "独立安静时段，减少等待和陌生气味刺激。",
    price: "¥168",
    items: ["猫咪专用洗护用品", "低噪音吹干", "基础梳毛与护理反馈"],
    button: "预约此项",
    featured: false,
  },
] as const;

const reviews = [
  {
    rating: 5,
    level: "五星好评",
    text: "家里比熊很怕吹风，这次居然没有崩溃。洗完毛很蓬，店员还提醒耳朵有点红。",
    person: "陈思颖",
    pet: "比熊 · 奶盖",
  },
  {
    rating: 5,
    level: "五星好评",
    text: "猫咪单独预约了安静时段，回来身上很干净，脚垫也修得很细，反馈照片很安心。",
    person: "林佳慧",
    pet: "英短 · 豆沙",
  },
  {
    rating: 5,
    level: "五星好评",
    text: "造型没有剪太短，和沟通的一样。价格透明，打结加项也提前说清楚了。",
    person: "黄俊杰",
    pet: "泰迪 · 小栗",
  },
  {
    rating: 5,
    level: "五星好评",
    text: "金毛毛量很大，以前吹不透会有味道。这次回家两天还是清爽的，耳朵也处理得很干净。",
    person: "吴佩珊",
    pet: "金毛 · Sunny",
  },
  {
    rating: 4,
    level: "四星满意",
    text: "第一次带老年犬洗护，工作人员一直慢慢来，中途还给我发状态照片，整个过程很放心。",
    person: "张嘉伟",
    pet: "雪纳瑞 · 阿布",
  },
  {
    rating: 4,
    level: "四星满意",
    text: "我家猫很敏感，店里没有混着狗狗排队，接回来的时候情绪很稳定，毛也顺了很多。",
    person: "何雨晴",
    pet: "布偶 · 糯米",
  },
  {
    rating: 3,
    level: "三星建议",
    text: "预约接送很准时，洗完会说明皮肤干燥的位置和在家梳毛的方法，不只是洗完就结束。",
    person: "周明轩",
    pet: "柯基 · 饼干",
  },
  {
    rating: 3,
    level: "三星建议",
    text: "店里环境比照片还干净，美容台和毛巾都分区摆放。狗狗回来香味很自然，不刺鼻。",
    person: "郑雅婷",
    pet: "博美 · 芝士",
  },
] as const;

function getTomorrowDateValue() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return tomorrow.toLocaleDateString("en-CA");
}

const defaultBookingTime = "10:00-12:00";

const reviewLevels = [
  { value: "all", label: "全部评价" },
  { value: "5", label: "五星好评" },
  { value: "4", label: "四星满意" },
  { value: "3", label: "三星建议" },
] as const;

const contactItems = [
  ["电", "138-0000-1234", "周一至周日 10:00-20:00"],
  ["址", "NTU CCDS N3.1 二楼北侧", "到达 N3.1 后上二楼，沿北侧连廊前往"],
  ["微", "paopaw-grooming", "添加微信可发送宠物照片提前评估"],
] as const;

const estimateMatrix = {
  小型犬: {
    基础沐浴: ["¥98-128", "约 45-60 分钟，含基础清洁、吹干和足底护理。"],
    全套美容造型: ["¥198-268", "约 90-120 分钟，含基础洗护、造型沟通和全身修剪。"],
    猫咪安心洗护: ["建议改选猫咪", "犬类更适合基础沐浴或全套美容造型。"],
    "皮毛养护/开结": ["¥138-238", "按毛结范围、毛量和护理时长调整。"],
  },
  中大型犬: {
    基础沐浴: ["¥158-238", "约 70-100 分钟，按体重、毛量和吹干时长浮动。"],
    全套美容造型: ["¥298-468", "适合边牧、金毛、萨摩耶等，重毛量需到店确认。"],
    猫咪安心洗护: ["建议改选猫咪", "犬类更适合基础沐浴或全套美容造型。"],
    "皮毛养护/开结": ["¥238-520", "重度打结会先评估是否适合开结或局部修剪。"],
  },
  猫咪: {
    基础沐浴: ["¥168-228", "安排猫咪安静时段，含专用洗护和低噪音吹干。"],
    全套美容造型: ["¥228-328", "含基础洗护和局部修剪，需根据配合度确认。"],
    猫咪安心洗护: ["¥168-238", "独立时段、猫咪专用用品，降低陌生气味刺激。"],
    "皮毛养护/开结": ["¥198-360", "按打结位置、配合度和护理时长调整。"],
  },
  其他宠物: {
    基础沐浴: ["需先评估", "请添加微信发送照片，工作人员会确认是否可接待。"],
    全套美容造型: ["需先评估", "不同宠物护理流程差异较大，报价以沟通为准。"],
    猫咪安心洗护: ["需先评估", "此项目主要面向猫咪，其他宠物请先发送照片。"],
    "皮毛养护/开结": ["需先评估", "根据宠物品种、毛量和安全风险单独报价。"],
  },
} as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [toastVisible, setToastVisible] = useState(false);
  const [selectedPet, setSelectedPet] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedReviewLevel, setSelectedReviewLevel] = useState<(typeof reviewLevels)[number]["value"]>("all");

  const estimate =
    selectedPet && selectedService
      ? estimateMatrix[selectedPet as keyof typeof estimateMatrix]?.[
          selectedService as keyof (typeof estimateMatrix)[keyof typeof estimateMatrix]
        ]
      : null;
  const filteredReviews =
    selectedReviewLevel === "all"
      ? reviews
      : reviews.filter((review) => String(review.rating) === selectedReviewLevel);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % environmentSlides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [currentSlide]);

  function showSlide(index: number) {
    setCurrentSlide((index + environmentSlides.length) % environmentSlides.length);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToastVisible(true);
    setSelectedPet("");
    setSelectedService("");
    event.currentTarget.reset();
    window.setTimeout(() => setToastVisible(false), 4200);
  }

  return (
    <>
      <header className="topbar">
        <div className={`shell nav${menuOpen ? " open" : ""}`} id="nav">
          <a className="brand" href="#home" aria-label="泡泡爪宠物洗护店首页">
            <span className="brand-mark">爪</span>
            <span>泡泡爪宠物洗护</span>
          </a>
          <nav className="nav-links" aria-label="主导航">
            {[
              ["#services", "服务"],
              ["#environment", "环境"],
              ["#process", "流程"],
              ["#pricing", "价目"],
              ["#reviews", "评价"],
              ["#location", "位置"],
              ["#booking", "预约"],
            ].map(([href, label]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <a className="nav-action" href="tel:13800001234">
            电话咨询
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-label="展开导航"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero" aria-label="宠物洗护店主视觉">
          <div className="shell">
            <div className="hero-copy">
              <span className="eyebrow">猫狗分区洗护 · 一宠一消毒</span>
              <h1>让毛孩子干净、放松、香喷喷回家</h1>
              <p>专业洗护师根据毛发、皮肤和性格定制流程，从基础沐浴到造型修剪，都用温柔手法完成。</p>
              <div className="hero-actions">
                <a className="primary-btn" href="#booking">
                  立即预约
                </a>
                <a className="secondary-btn" href="#pricing">
                  查看套餐
                </a>
              </div>
              <div className="hero-stats" aria-label="门店亮点">
                <div className="stat">
                  <strong>12+</strong>
                  <span>洗护细节检查</span>
                </div>
                <div className="stat">
                  <strong>45min</strong>
                  <span>小型犬基础洗护</span>
                </div>
                <div className="stat">
                  <strong>4.9</strong>
                  <span>顾客满意评分</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="eyebrow">SERVICE</span>
                <h2>洗得干净，也照顾情绪</h2>
              </div>
              <p>每只宠物到店后先做状态观察，再安排洗护师和护理项目，敏感皮肤、幼宠、老年宠都有对应流程。</p>
            </div>
            <div className="service-grid">
              {services.map(([icon, title, text]) => (
                <article className="service-card" key={title}>
                  <div className="icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="environment" id="environment">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="eyebrow">SPACE</span>
                <h2>新加坡高端宠物洗护空间</h2>
              </div>
              <p>从接待等待到洗浴、造型，分区设计让宠物少受干扰，也让主人能直观看到门店的卫生和专业度。</p>
            </div>
            <div className="environment-carousel" aria-label="店内环境轮播">
              <div
                className="environment-track"
                id="environmentTrack"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {environmentSlides.map((slide) => (
                  <article className="environment-slide" aria-label={slide.label} key={slide.label}>
                    <img src={slide.image} alt={slide.alt} />
                    <div className="environment-caption">
                      <h3>{slide.label}</h3>
                      <p>{slide.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <button
                className="carousel-control prev"
                type="button"
                aria-label="上一张环境照片"
                onClick={() => showSlide(currentSlide - 1)}
              >
                ‹
              </button>
              <button
                className="carousel-control next"
                type="button"
                aria-label="下一张环境照片"
                onClick={() => showSlide(currentSlide + 1)}
              >
                ›
              </button>
              <div className="carousel-dots" aria-label="选择环境照片">
                {environmentSlides.map((slide, index) => (
                  <button
                    className={`carousel-dot${index === currentSlide ? " active" : ""}`}
                    type="button"
                    aria-label={`查看${slide.label}`}
                    key={slide.label}
                    onClick={() => showSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="shell process-layout">
            <div className="feature-photo">
              <img src="/assets/hero-pet-spa.png" alt="明亮干净的宠物洗护店内，一只狗狗和一只猫咪正在接受护理" />
            </div>
            <div>
              <span className="eyebrow">PROCESS</span>
              <h2>从进门到回家，每一步都可追踪</h2>
              <div className="steps">
                {steps.map(([title, text]) => (
                  <article className="step" key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pricing" id="pricing">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="eyebrow">PRICE</span>
                <h2>清晰套餐，按需加项</h2>
              </div>
              <p>价格会根据体型、毛量、打结程度略有调整，到店评估后再确认。</p>
            </div>
            <div className="price-grid">
              {prices.map((item) => (
                <article className={`price-card${item.featured ? " featured" : ""}`} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="price">
                    <strong>{item.price}</strong>
                    <span>起</span>
                  </div>
                  <ul className="checks">
                    {item.items.map((check) => (
                      <li key={check}>{check}</li>
                    ))}
                  </ul>
                  <a className={item.featured ? "primary-btn" : "secondary-btn"} href="#booking">
                    {item.button}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="eyebrow">REVIEWS</span>
                <h2>主人放心，宠物愿意再来</h2>
              </div>
              <p>我们更在意洗护体验本身：不催、不吓、不粗暴，让每一次到店都更轻松。</p>
            </div>
            <div className="review-toolbar" aria-label="评价等级筛选">
              {reviewLevels.map((level) => {
                const count =
                  level.value === "all"
                    ? reviews.length
                    : reviews.filter((review) => String(review.rating) === level.value).length;

                return (
                  <button
                    className={selectedReviewLevel === level.value ? "active" : ""}
                    type="button"
                    aria-pressed={selectedReviewLevel === level.value}
                    key={level.value}
                    onClick={() => setSelectedReviewLevel(level.value)}
                  >
                    <span>{level.label}</span>
                    <strong>{count}</strong>
                  </button>
                );
              })}
            </div>
            <div className="review-grid">
              {filteredReviews.map((review) => (
                <article className="review" key={`${review.person}-${review.rating}`}>
                  <div className="review-topline">
                    <div className="stars" aria-label={`${review.rating} 星评价`}>
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </div>
                    <span>{review.level}</span>
                  </div>
                  <p>{review.text}</p>
                  <div className="person">
                    <strong>{review.person}</strong>
                    <span>{review.pet}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="location" id="location">
          <div className="shell">
            <div className="section-head">
              <div>
                <span className="eyebrow">LOCATION</span>
                <h2>到店位置示意</h2>
              </div>
              <p>门店设在 NTU CCDS 学院 N3.1 楼，二楼最北侧。到达 N3.1 后请上到二楼，沿北侧连廊即可看到门店入口。</p>
            </div>
            <div className="location-layout">
              <div className="location-info">
                <h3>NTU CCDS · N3.1 北侧二楼</h3>
                <p>适合步行到店或校内接送。预约时可备注“在 N3.1 二楼北侧等候”，工作人员会按时段确认接送点。</p>
                <div className="waypoints">
                  {[
                    ["抵达 CCDS / N3.1", "先找到 N3.1 楼，入口位于 CCDS 教学与办公区附近。"],
                    ["上到二楼", "乘电梯或楼梯到 Level 2，注意楼层指示。"],
                    ["走向最北侧", "沿二楼连廊向北，看到泡泡爪门店标识即到。"],
                  ].map(([title, text], index) => (
                    <div className="waypoint" key={title}>
                      <span>{index + 1}</span>
                      <div>
                        <strong>{title}</strong>
                        <small>{text}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="map-card" aria-label="NTU CCDS N3.1 二楼北侧门店位置卡通地图">
                <div className="map-illustration">
                  <img
                    src="/assets/ntu-ccds-cartoon-map.png"
                    alt="NTU CCDS N3.1 附近楼群的卡通校园地图，爪印路线指向二楼北侧的宠物洗护店"
                  />
                  <div className="map-toolbar">
                    <span>NTU CCDS N3.1</span>
                    <strong>二楼北侧</strong>
                  </div>
                  <div className="map-zoom" aria-hidden="true">
                    <span>+</span>
                    <span>-</span>
                  </div>
                  <div className="map-label north">北 ↑</div>
                  <div className="map-label destination">
                    <strong>泡泡爪宠物洗护</strong>
                    <span>N3.1 · 二楼最北侧</span>
                  </div>
                  <div className="map-label entry">
                    <strong>CCDS / N3.1 入口</strong>
                    <span>上到二楼后沿北侧连廊前往</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="shell booking-layout">
            <div className="contact-panel">
              <span className="eyebrow">BOOKING</span>
              <h2>预约到店</h2>
              <p>提交后工作人员会在营业时间内联系你确认体型、毛量和具体时段。</p>
              <div className="contact-list">
                {contactItems.map(([icon, title, text]) => (
                  <div className="contact-item" key={title}>
                    <span>{icon}</span>
                    <div>
                      <strong>{title}</strong>
                      <small>{text}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form className="form" id="bookingForm" onSubmit={handleSubmit}>
              <div className={`toast${toastVisible ? " show" : ""}`} id="toast">
                预约信息已记录，稍后请用门店电话或微信确认。
              </div>
              <div className="field">
                <label htmlFor="name">主人称呼</label>
                <input id="name" name="name" type="text" placeholder="例如：林女士" required />
              </div>
              <div className="field">
                <label htmlFor="phone">联系电话</label>
                <input id="phone" name="phone" type="tel" placeholder="请输入手机号" required />
              </div>
              <div className="field">
                <label htmlFor="pet">宠物类型</label>
                <select id="pet" name="pet" required value={selectedPet} onChange={(event) => setSelectedPet(event.target.value)}>
                  <option value="">请选择</option>
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="service">预约项目</label>
                <select
                  id="service"
                  name="service"
                  required
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                >
                  <option value="">请选择</option>
                  <option>基础沐浴</option>
                  <option>全套美容造型</option>
                  <option>猫咪安心洗护</option>
                  <option>皮毛养护/开结</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="date">期望日期</label>
                <input id="date" name="date" type="date" required defaultValue={getTomorrowDateValue()} />
              </div>
              <div className="estimate-panel field full" aria-live="polite">
                <div>
                  <span>预计价格</span>
                  <strong>{estimate ? estimate[0] : "请选择宠物类型和预约项目"}</strong>
                </div>
                <p>{estimate ? estimate[1] : "价格会根据体型、毛量、打结程度和当天评估微调，提交预约前可先预估预算。"}</p>
              </div>
              <div className="field">
                <label htmlFor="time">期望时段</label>
                <select id="time" name="time" required defaultValue={defaultBookingTime}>
                  <option value="">请选择</option>
                  <option value={defaultBookingTime}>{defaultBookingTime}</option>
                  <option>13:00-15:00</option>
                  <option>15:00-17:00</option>
                  <option>18:00-20:00</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="note">宠物情况</label>
                <textarea id="note" name="note" placeholder="例如：是否怕吹风、是否打结、近期皮肤状态等" />
              </div>
              <div className="field full">
                <button className="primary-btn" type="submit">
                  提交预约
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-row">
          <span>© 2026 泡泡爪宠物洗护店</span>
          <span>一宠一毛巾 · 一宠一消毒 · 猫狗分时段</span>
        </div>
      </footer>
    </>
  );
}
