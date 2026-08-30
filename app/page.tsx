const chapters = [
  {
    number: '01',
    eyebrow: 'Recognition',
    title: 'CampusAward 2021',
    copy: '初代グランプリ。ここから、次の景色へ。',
    meta: 'Grand Prix / 2021',
    className: 'work-card work-card--large',
  },
  {
    number: '02',
    eyebrow: 'Editorial',
    title: 'Ray Campus Girl',
    copy: 'クールなビジュアルと、意外とおしゃべり好きな素顔。',
    meta: 'Magazine / 2021',
    className: 'work-card work-card--rose',
  },
  {
    number: '03',
    eyebrow: 'Next scene',
    title: 'Model / Actress',
    copy: '画面の中に、ひとり分の温度を残す。',
    meta: 'Ongoing direction',
    className: 'work-card work-card--ink',
  },
];

const principles = [
  ['01', '目を惹く', '一瞬で終わらない、視線の余韻。'],
  ['02', '言葉を持つ', '見た目の奥にある考えまで、丁寧に。'],
  ['03', '余白をつくる', 'その人らしさが立ち上がる空間を。'],
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="大原凪紗 ホーム">
          <span className="wordmark-mark">N</span>
          <span>
            <strong>NAGISA OHARA</strong>
            <small>portfolio / 2021—</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="メインナビゲーション">
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">
          <span>Let&apos;s talk</span>
          <ArrowUpRight />
        </a>
      </header>

      <div id="top" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow eyebrow--accent">
            <span className="eyebrow-dot" />
            Model / Actress
          </p>
          <h1>
            静かな意志を、
            <em>ちゃんと遠くへ。</em>
          </h1>
          <p className="hero-lead">
            大原凪紗の、いままでとこれから。<br />
            ひとつの表情から、物語をはじめる。
          </p>
          <a className="text-link" href="#about">
            <span>Discover the story</span>
            <ArrowUpRight />
          </a>
        </div>

        <div className="hero-art-wrap">
          <div className="hero-art-label hero-art-label--top">RAY / 2021</div>
          <img
            className="hero-art"
            src="/nagisa-ray-portrait.webp"
            alt="Ray掲載の大原凪紗さんのポートレート"
          />
          <div className="hero-art-name">
            <span>大原</span>
            <span>凪紗</span>
          </div>
          <div className="hero-art-label hero-art-label--bottom">TOKYO / JAPAN</div>
        </div>

        <div className="hero-footer">
          <span>Selected archive</span>
          <span className="hero-line" />
          <span className="scroll-note">Scroll to explore <span>↓</span></span>
        </div>
      </div>

      <section id="about" className="about-section section-pad">
        <div className="section-kicker">
          <span className="section-number">01</span>
          <span>About Nagisa</span>
        </div>
        <div className="about-grid">
          <div className="about-title-wrap">
            <p className="display-note">a little more<br />than a first impression.</p>
            <span className="vertical-word">PERSONALITY / PRESENCE / POISE</span>
          </div>
          <div className="about-copy">
            <h2>惹きつけるのは、<br /><em>完成された美しさ</em>だけじゃない。</h2>
            <p>
              目を惹く佇まい。話したときに残る言葉。ふとした瞬間に見える、飾らない表情。
              大原凪紗は、そのどれもをひとつの魅力として届けていく。
            </p>
            <p>
              ここにあるのは、ひとつの肩書きに収まりきらない、表現の記録。モデルとして、女優として、
              そしてひとりの人として。次の一歩までを、丁寧に。
            </p>
            <div className="about-signature">NAGISA OHARA <span>— profile / 01</span></div>
          </div>
        </div>
      </section>

      <section id="works" className="works-section section-pad">
        <div className="section-heading">
          <div className="section-kicker">
            <span className="section-number">02</span>
            <span>Selected chapters</span>
          </div>
          <p>Known moments,<br /><em>new perspective.</em></p>
        </div>

        <div className="works-grid">
          {chapters.map((chapter) => (
            <article className={chapter.className} key={chapter.number}>
              <div className="work-card-top">
                <span>{chapter.number}</span>
                <span>{chapter.eyebrow}</span>
              </div>
              {chapter.number === '01' && (
                <div className="work-card-art">
                  <img src="/nagisa-campus-award.webp" alt="CampusAward 2021受賞式の日の大原凪紗さん" />
                  <span className="art-stamp">GRAND<br />PRIX</span>
                </div>
              )}
              {chapter.number === '02' && (
                <div className="work-card-photo work-card-photo--ray">
                  <img src="/nagisa-ray-daily.webp" alt="Ray掲載の大原凪紗さんのセルフポートレート" />
                  <span className="photo-caption">Ray Campus Girl / daily note</span>
                </div>
              )}
              {chapter.number === '03' && (
                <div className="work-card-photo work-card-photo--press">
                  <img src="/nagisa-award-prtimes.jpg" alt="PR TIMES掲載の大原凪紗さんのポートレート" />
                  <span className="photo-caption">Portrait / press archive</span>
                </div>
              )}
              <div className="work-card-bottom">
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.copy}</p>
                </div>
                <span className="meta-label">{chapter.meta}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="source-note">
          写真・プロフィール出典：<a href="https://ray-web.jp/155308" target="_blank" rel="noreferrer">Ray WEB <ArrowUpRight /></a><a href="https://prtimes.jp/main/html/rd/p/000000050.000039568.html" target="_blank" rel="noreferrer">PR TIMES <ArrowUpRight /></a>
        </p>
      </section>

      <section className="principles-section section-pad">
        <div className="section-kicker">
          <span className="section-number">03</span>
          <span>What stays</span>
        </div>
        <div className="principles-grid">
          <h2>人の記憶に残る、<br /><em>3つの余白。</em></h2>
          <div className="principles-list">
            {principles.map(([number, title, copy]) => (
              <div className="principle" key={number}>
                <span className="principle-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowUpRight />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section section-pad">
        <div className="section-heading section-heading--timeline">
          <div className="section-kicker">
            <span className="section-number">04</span>
            <span>Archive / timeline</span>
          </div>
          <p>One chapter ends.<br /><em>Another begins.</em></p>
        </div>
        <div className="timeline">
          <div className="timeline-item timeline-item--current">
            <span className="timeline-year">2021</span>
            <div>
              <span className="timeline-type">Recognition</span>
              <h3>CampusAward 2021<br />初代グランプリ</h3>
            </div>
            <span className="timeline-mark">01</span>
          </div>
          <div className="timeline-item">
            <span className="timeline-year">2021</span>
            <div>
              <span className="timeline-type">Next step</span>
              <h3>モデル・女優として<br />芸能活動を開始</h3>
            </div>
            <span className="timeline-mark">02</span>
          </div>
          <div className="timeline-item">
            <span className="timeline-year">NOW</span>
            <div>
              <span className="timeline-type">Open chapter</span>
              <h3>新しい表現を、<br />ここから。</h3>
            </div>
            <span className="timeline-mark">03</span>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <div className="contact-frame">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-dot" />Contact</p>
          <h2>次の一枚を、<br /><em>一緒につくろう。</em></h2>
          <p className="contact-copy">撮影・出演・コラボレーションのご相談はこちらから。</p>
          <a className="contact-button" href="#top">
            <span>Start a conversation</span>
            <ArrowUpRight />
          </a>
          <div className="contact-side-note">NAGISA OHARA<br />OPEN FOR NEW STORIES</div>
        </div>
      </section>

      <footer className="site-footer">
        <span>© NAGISA OHARA</span>
        <span>Portfolio / 2021—</span>
        <span className="site-footer-luna">Built with 5.6 Luna</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
