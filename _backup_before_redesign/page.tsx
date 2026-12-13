const contactUrl = "https://gtec88.co.jp/contact/"
const instagramUrl = "https://www.instagram.com/gtecsaiko/"

function Arrow() { return <span aria-hidden="true">↗</span> }

function Icon({ name }: { name: "salary" | "bonus" | "beginner" | "team" | "shield" | "calendar" | "car" | "award" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  const icons = {
    salary: <><rect x="3" y="6" width="18" height="13" rx="1" /><path d="M3 10h18M9 15h6" /></>,
    bonus: <><path d="M5 9h14v11H5zM3 6h18v4H3zM12 6v14M12 6c-4 0-5-4-2-4 2 0 2 4 2 4Zm0 0c4 0 5-4 2-4-2 0-2 4-2 4Z" /></>,
    beginner: <><path d="M12 21V9M12 14c-5 0-7-3-7-7 5 0 7 3 7 7Zm0-3c4 0 6-2 6-6-4 0-6 2-6 6Z" /></>,
    team: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2.5 20v-2c0-3.2 2.2-5 5.5-5s5.5 1.8 5.5 5v2M14 14c4.6-.7 7.5 1.2 7.5 4.5V20" /></>,
    shield: <><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-5" /></>,
    calendar: <><rect x="4" y="5" width="16" height="15" rx="1" /><path d="M8 3v4M16 3v4M4 9h16M8 13h2M14 13h2M8 17h2" /></>,
    car: <><path d="m5 10 2-5h10l2 5M3 10h18v8H3zM6 18v3M18 18v3M6 14h2M16 14h2" /></>,
    award: <><circle cx="12" cy="9" r="5" /><path d="m9 14-1 7 4-2 4 2-1-7" /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name]}</svg>
}

function SectionTitle({ eyebrow, children, light = false }: { eyebrow: string; children: React.ReactNode; light?: boolean }) {
  return <div className={`section-title${light ? " light" : ""}`}><p>{eyebrow}</p><h2>{children}</h2></div>
}

export default function Home() {
  return <main id="top">
    <header className="site-header">
      <a className="brand" href="#top"><img src="/images/gtec-logo.png" alt="G-TEC 株式会社ジー・テック" /><span>RECRUIT 2026</span></a>
      <nav aria-label="ページ内メニュー"><a href="#appeal">働く魅力</a><a href="#work">仕事を知る</a><a href="#people">人を知る</a><a href="#info">募集要項</a></nav>
      <a className="header-entry" href={contactUrl}>応募・相談する <Arrow /></a>
    </header>

    <section className="hero">
      <img className="hero-photo" src="/images/recruit-hero.jpg" alt="高所作業車で通信工事を行うジー・テックの社員" />
      <div className="hero-overlay" />
      <div className="hero-copy">
        <p className="hero-label"><span>RECRUITING</span> 未経験歓迎・正社員募集</p>
        <h1>未経験から<br /><em>月給22万円</em>{" "}<br />一生モノの技術を</h1>
        <p className="hero-lead">佐賀で正社員賞与年2回<br />ゼロから始めて街を支えるプロになる</p>
        <div className="hero-facts"><span><small>月給</small><b>22</b>〜45万円</span><span><small>賞与 年</small><b>2</b>回</span><span><small>経験</small><b>不問</b></span></div>
        <a className="primary-cta" href={contactUrl}><span><small>応募するか迷っていてもOK</small>まずは仕事内容を聞いてみる</span><Arrow /></a>
      </div>
      <p className="hero-caption">ELECTRICAL COMMUNICATION / CIVIL ENGINEERING</p>
    </section>

    <section className="worry-section"><div className="content-width">
      <p className="worry-intro">仕事を探すとき<br />こんな不安はありませんか？</p>
      <div className="worry-grid"><article><span>01</span><h3>経験も資格もないけど<br />本当に始められる？</h3></article><article><span>02</span><h3>将来につながる技術を<br />身につけたい</h3></article><article><span>03</span><h3>収入も休みも<br />どちらも大切にしたい</h3></article></div>
      <div className="worry-answer"><b>その不安ジー・テックなら大丈夫</b><p>一人で放り出すことはありません先輩と一緒に現場を経験しできることを一つずつ増やしていけます</p></div>
    </div></section>

    <section className="appeal-section" id="appeal"><div className="content-width"><SectionTitle eyebrow="WHAT YOU GET / この転職で手に入るもの">仕事を変えて<br />未来も変える</SectionTitle>
      <div className="appeal-grid">
        <article><div className="appeal-no">01</div><Icon name="beginner" /><small>SKILL</small><h3>将来も使える<br />専門技術</h3><p>設計・調査・施工の基本から先輩と現場を経験しながら学べます</p><strong>経験不問</strong></article>
        <article><div className="appeal-no">02</div><Icon name="salary" /><small>INCOME</small><h3>頑張りが返ってくる<br />安定収入</h3><p>月給22〜45万円資格手当・昇給・賞与で身につけた力を評価します</p><strong>賞与 年2回</strong></article>
        <article><div className="appeal-no">03</div><Icon name="team" /><small>TEAM</small><h3>一人で抱え込まない<br />仲間と安心</h3><p>現場では声を掛け合い分からないことをすぐに相談できる環境です</p><strong>チームで現場へ</strong></article>
      </div>
    </div></section>

    <section className="mid-cta"><div><p>まだ応募を決めなくて大丈夫</p><h2>仕事内容や職場について<br />まずは聞いてみませんか？</h2><span>応募前のちょっとした相談も歓迎しています</span></div><a href={contactUrl}><small>相談だけでもOK</small>話を聞いてみる <Arrow /></a></section>

    <section className="work-section" id="work"><div className="content-width"><SectionTitle eyebrow="OUR WORK / 仕事を知る">地域の暮らしを<br />支える仕事</SectionTitle>
      <p className="section-lead">電気通信設備の設計・施工・保守を中心に土木工事や電気工事まで毎日の「つながる」「使える」を守っています</p>
      <div className="work-cards">
        <article><img src="/images/training.jpg" alt="社内で設計や調査について学ぶ社員" /><div><span>01 / OFFICE WORK</span><h3>通信設備の設計・現場調査</h3><p>パソコンを使った図面や書類の作成と設備を設置する場所の調査を行います</p></div></article>
        <article><img src="/images/field-team.jpg" alt="現場で作業内容を確認する社員たち" /><div><span>02 / FIELD WORK</span><h3>通信工事・土木作業</h3><p>通信工事全般とそれに伴う土木作業をチームで安全に進めます</p></div></article>
      </div>
    </div></section>

    <section className="growth-section">
      <div className="growth-photo"><img src="/images/safety.jpg" alt="安全確認をしながら現場作業を進める社員" /></div>
      <div className="growth-copy"><SectionTitle eyebrow="YOUR FIRST STEPS / 入社後の成長" light>「自分にできる？」を<br />「自分にもできた」へ</SectionTitle>
        <div className="growth-steps"><article><b>STEP 01</b><div><h3>道具と安全の基本を知る</h3><p>まずは仕事の流れと現場でいちばん大切な安全を学びます</p></div></article><article><b>STEP 02</b><div><h3>先輩と現場へ</h3><p>チームの一員としてできる作業から少しずつ経験します</p></div></article><article><b>STEP 03</b><div><h3>資格と専門技術に挑戦</h3><p>実務を重ねながら自分の強みになる技術を伸ばします</p></div></article></div>
      </div>
    </section>

    <section className="people-section" id="people"><div className="content-width"><SectionTitle eyebrow="OUR TEAM / 人を知る">働く人が<br />会社のいちばんの魅力</SectionTitle>
      <div className="people-layout"><figure className="team-photo"><img src="/images/recruit-team.jpg" alt="会社前に集まったジー・テックの社員" /><figcaption>幅広い世代の社員が活躍しています</figcaption></figure>
        <div className="people-message"><p>転職先を決めるなら<br />一緒に働く人も大切だから</p><h3>顔が見える<br />仲間がいる</h3><p>困ったときは声を掛け合い現場ではチームで動く社員同士の親睦を深める社内イベントも行っています</p><a href={instagramUrl} target="_blank" rel="noreferrer">Instagramで普段の様子を見る <Arrow /></a></div>
      </div>
    </div></section>

    <section className="numbers-section"><div className="content-width"><SectionTitle eyebrow="WORK STYLE / 数字と制度">安心して続けられる<br />働き方を</SectionTitle>
      <div className="numbers-grid"><article><Icon name="salary" /><small>MONTHLY SALARY</small><p><b>22</b>〜<b>45</b><span>万円</span></p><em>経験・能力・資格等を考慮</em></article><article><Icon name="bonus" /><small>BONUS</small><p>年 <b>2</b><span>回</span></p><em>頑張りを収入へ還元</em></article><article><Icon name="team" /><small>TEAM MEMBERS</small><p><b>20</b><span>名</span></p><em>2023年4月現在</em></article></div>
      <div className="benefit-grid"><span><Icon name="award" />資格手当</span><span><Icon name="shield" />社会保険完備</span><span><Icon name="calendar" />有給制度</span><span><Icon name="car" />マイカー通勤可</span><span><Icon name="calendar" />長期休暇あり</span><span><Icon name="team" />育児休暇</span></div>
    </div></section>

    <section className="fit-section"><img src="/images/worker-profile.jpg" alt="現場で作業を確認する社員" /><div><SectionTitle eyebrow="WHO WE WANT / 求める人物像" light>特別な経験より<br />前向きな気持ち</SectionTitle>
      <ul><li><b>01</b><span>技術を身につけてしっかり成長したい</span></li><li><b>02</b><span>挨拶や身だしなみを大切にできる</span></li><li><b>03</b><span>仲間と協力し仕事に真面目に向き合える</span></li></ul>
    </div></section>

    <section className="job-section" id="info"><div className="content-width"><SectionTitle eyebrow="JOB INFORMATION / 募集要項">あなたの挑戦を<br />お待ちしています</SectionTitle>
      <div className="apply-reassurance"><b>応募前に知ってほしいこと</b><span>経験不問</span><span>質問・相談だけでも歓迎</span><span>仕事内容を聞いてから検討OK</span></div>
      <div className="job-content"><div className="job-table">
        <dl><dt>募集職種</dt><dd>通信設備の設計および現場調査作業員<br />通信設備の現場作業および土木作業員</dd></dl><dl><dt>雇用形態</dt><dd>正社員（試用期間3ヶ月）</dd></dl><dl><dt>給与</dt><dd><strong>月給 220,000円〜450,000円</strong><small>経験・能力・資格等を考慮します</small></dd></dl><dl><dt>応募条件</dt><dd>18歳以上・普通自動車運転免許<br />経験不問／経験者・資格保有者優遇</dd></dl><dl><dt>勤務地</dt><dd>主に佐賀県内<br />佐賀県佐賀市鍋島二丁目5-21</dd></dl><dl><dt>勤務時間</dt><dd>設計 8:30〜17:30<br />現場 8:00〜17:30 または 8:30〜18:00</dd></dl><dl><dt>休日・休暇</dt><dd>職種および社内カレンダーによる<br />お盆・年末年始・GW</dd></dl>
      </div><aside><img src="/images/office.jpg" alt="明るいジー・テックのオフィス" /><p><b>いきなり応募でなくても大丈夫</b><br />仕事内容や働き方について気になることからご相談ください</p><a className="primary-cta orange" href={contactUrl}><span><small>応募前の相談はこちら</small>仕事内容を聞いてみる</span><Arrow /></a></aside></div>
      <p className="job-note">掲載内容は採用情報の要約です詳しい条件は面談時にご案内します</p>
    </div></section>

    <section className="final-entry"><img src="/images/worker-action.jpg" alt="通信工事に取り組む社員" /><div className="final-overlay" /><div className="final-copy"><p>ENTRY</p><h2>未経験の今が<br />いちばん若いスタート地点</h2><span>月給22万円から技術者としての一歩を<br />応募を決める前の相談も歓迎します</span><div><a href={contactUrl}>仕事内容を聞いてみる <Arrow /></a><a href="tel:0952375768">電話 0952-37-5768</a></div></div></section>

    <footer><a className="brand footer-brand" href="#top"><img src="/images/gtec-logo.png" alt="G-TEC 株式会社ジー・テック" /></a><p>〒849-0937 佐賀県佐賀市鍋島2-5-21<br />© G-TEC CO., LTD.</p><a href="#top">PAGE TOP ↑</a></footer>
    <a className="mobile-entry" href={contactUrl}>応募・相談する <Arrow /></a>
  </main>
}
