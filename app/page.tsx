const contactUrl = "https://gtec88.co.jp/contact/"
const instagramUrl = "https://www.instagram.com/gtecsaiko/"

function ImagePlaceholder({ label, note, className = "" }: { label: string; note: string; className?: string }) {
  return <div className={`image-placeholder ${className}`} role="img" aria-label={`${label} ${note}`}><span className="image-icon">▧</span><strong>{label}</strong><small>{note}</small></div>
}

function Arrow() { return <span aria-hidden="true">↗</span> }

function FeatureIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "square" as const, strokeLinejoin: "miter" as const }
  const icons: Record<string, React.ReactNode> = {
    salary: <><rect x="4" y="7" width="16" height="11" /><path d="M4 10h16M9 14h6M12 11v6" /></>,
    bonus: <><path d="M5 9h14v11H5zM3 6h18v4H3zM12 6v14M12 6c-4 0-5-4-2-4 2 0 2 4 2 4Zm0 0c4 0 5-4 2-4-2 0-2 4-2 4Z" /></>,
    beginner: <><path d="M12 21V9M12 14c-5 0-7-3-7-7 5 0 7 3 7 7Zm0-3c4 0 6-2 6-6-4 0-6 2-6 6Z" /></>,
    rise: <><path d="m4 17 5-5 4 3 7-8M15 7h5v5" /></>,
    award: <><circle cx="12" cy="9" r="5" /><path d="m9 14-1 7 4-2 4 2-1-7" /></>,
    shield: <><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-5" /></>,
    retire: <><circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" /></>,
    calendar: <><rect x="4" y="5" width="16" height="15" /><path d="M8 3v4M16 3v4M4 9h16M8 13h2M14 13h2M8 17h2" /></>,
    family: <><path d="M7 13c-3 0-5 2-5 5v2h10v-2c0-3-2-5-5-5Zm0-2a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 12a3 3 0 1 0 0-6M14 14h2c3 0 5 2 5 5v1h-7" /></>,
    car: <><path d="m5 10 2-5h10l2 5M3 10h18v8H3zM6 18v3M18 18v3M6 14h2M16 14h2" /></>,
    holiday: <><path d="M12 3v18M5 6l14 12M19 6 5 18M3 12h18" /><circle cx="12" cy="12" r="4" /></>,
    staff: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2.5 20v-2c0-3.2 2.2-5 5.5-5s5.5 1.8 5.5 5v2M14 14c4.6-.7 7.5 1.2 7.5 4.5V20" /></>,
  }
  return <svg className="feature-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name]}</svg>
}

export default function Home() {
  return <main id="top">
    <header className="site-header">
      <a className="logo-area" href="#top" aria-label="採用ページトップ"><span className="logo-box">ここにロゴ</span><span><b>株式会社ジー テック</b><small>RECRUIT SITE</small></span></a>
      <nav aria-label="ページ内メニュー"><a href="#work">仕事を知る</a><a href="#people">職場を知る</a><a href="#info">募集要項</a></nav>
      <div className="header-links"><a className="header-insta" href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a><a className="header-entry" href={contactUrl}>応募する <Arrow /></a></div>
    </header>

    <section className="hero">
      <ImagePlaceholder className="hero-image" label="ここにメイン画像" note="おすすめ 佐賀の風景と現場で働く社員が一緒に写る横長写真" />
      <div className="hero-shade" />
      <div className="hero-message"><p>G-TEC RECRUITING</p><h1>未経験から<br /><em>街を支えるプロへ</em></h1><span>佐賀で働く正社員を募集中</span><div className="hero-points"><b>月給22〜45万円</b><b>賞与 年2回</b><b>未経験歓迎</b></div></div>
      <div className="hero-sidecopy"><span>電気通信設備</span><span>設計 施工 保守</span></div>
      <a className="hero-entry" href={contactUrl}><small>応募前の相談も歓迎</small><b>まずは気軽に話を聞く</b><Arrow /></a>
      <div className="scroll">SCROLL <span>↓</span></div>
    </section>

    <section className="opening content-width">
      <div className="section-head"><p>私たちについて <span>ABOUT G-TEC</span></p><h2>技術でつなぐ<br />地域の安心と暮らし</h2></div>
      <div className="opening-copy"><p>ジー テックの主軸は<br />電気通信設備の設計 施工 保守です</p><p>防犯カメラ設置やLAN工事 造成などの土木工事 大木や樹木の伐採 一般住宅の電気工事まで幅広く対応しています</p><p>地域の暮らしを確かな技術で支えるために<br />次の世代を担う仲間を募集しています</p></div>
    </section>

    <section className="photo-story content-width" aria-label="職場写真エリア">
      <ImagePlaceholder className="photo-large" label="ここに社員集合写真" note="おすすめ 会社の前で社員が自然に笑っている横写真" />
      <ImagePlaceholder className="photo-small" label="ここに仕事中の写真" note="おすすめ 先輩が若手へ教えている場面" />
      <p className="photo-caption"><b>G-TEC</b><span>TRUSTED TECHNICAL TEAM<br />設計から施工 保守まで一貫対応</span></p>
    </section>

    <section className="work-section" id="work">
      <div className="content-width"><div className="section-head centered"><p>仕事を知る <span>OUR WORK</span></p><h2>暮らしのあたりまえを<br />守る仕事</h2></div>
        <div className="work-list">
          <article><ImagePlaceholder label="ここに設計の仕事写真" note="おすすめ PCで図面を確認する社員の横写真" /><div className="work-copy"><span>01</span><p>DESIGN AND SURVEY</p><h3>通信設備の設計<br />現場調査</h3><p className="body-copy">パソコンを使った図面や書類の作成と通信設備を設置する場所の調査を行います 未経験の方にも基本から丁寧にお伝えします</p></div></article>
          <article><ImagePlaceholder label="ここに現場作業の写真" note="おすすめ 青空の下でチーム作業をする社員の横写真" /><div className="work-copy"><span>02</span><p>COMMUNICATION AND CIVIL</p><h3>通信工事<br />土木作業</h3><p className="body-copy">通信工事全般とそれに伴う土木作業を行います いつもチームで動くので分からないことはすぐ相談できます</p></div></article>
        </div>
      </div>
    </section>

    <section className="people-section content-width" id="people">
      <div className="people-copy"><div className="section-head"><p>職場を知る <span>OUR CULTURE</span></p><h2>仲間と笑える<br />あたたかい職場</h2></div><p>従業員同士の仲が良く 現場でも声を掛け合いながら仕事を進めています 歓迎会やBBQ 忘年会など社員同士で楽しむ時間も大切にしています</p></div>
      <div className="people-photos"><ImagePlaceholder className="people-main" label="ここに職場の雰囲気写真" note="おすすめ 休憩中に社員同士が笑って話す写真" /><ImagePlaceholder className="people-sub" label="ここに交流イベント写真" note="おすすめ BBQや忘年会の集合写真" /></div>
    </section>

    <section className="numbers" aria-labelledby="team-numbers-title">
      <div className="content-width"><div className="section-head centered"><p>数字でちょっとご紹介 <span>ABOUT US</span></p><h2 id="team-numbers-title">ジー テックって<br />こんな会社です</h2></div><div className="number-grid">
        <article><div className="data-icon"><FeatureIcon name="staff" /></div><small>TEAM MEMBERS</small><p><b>20</b>名</p><em>2023年4月現在</em></article>
        <article><div className="data-icon"><FeatureIcon name="salary" /></div><small>MONTHLY SALARY</small><p><b>22〜45</b>万円</p><em>経験 能力 資格等を考慮</em></article>
        <article><div className="data-icon"><FeatureIcon name="bonus" /></div><small>BONUS</small><p>年<b>2</b>回</p><em>頑張りを収入へ還元</em></article>
      </div></div>
    </section>

    <section className="benefits content-width"><div className="section-head centered"><p>働く環境 <span>WORK STYLE</span></p><h2>仕事も自分の時間も<br />どちらも大切に</h2></div><div className="benefit-grid">
      <article><FeatureIcon name="bonus" /><div><b>賞与 年2回</b><small>頑張りを収入へ還元</small></div></article><article><FeatureIcon name="rise" /><div><b>昇給あり</b><small>成長をきちんと評価</small></div></article><article><FeatureIcon name="award" /><div><b>資格手当</b><small>技術の習得を応援</small></div></article>
      <article><FeatureIcon name="shield" /><div><b>社会保険完備</b><small>安心して働ける環境</small></div></article><article><FeatureIcon name="retire" /><div><b>退職金制度</b><small>将来まで見据えた制度</small></div></article><article><FeatureIcon name="calendar" /><div><b>有給制度</b><small>必要な休みを取得</small></div></article>
      <article><FeatureIcon name="family" /><div><b>育児休暇</b><small>家族との時間も大切に</small></div></article><article><FeatureIcon name="car" /><div><b>マイカー通勤可</b><small>毎日の通勤を快適に</small></div></article><article><FeatureIcon name="holiday" /><div><b>長期休暇あり</b><small>GW お盆 年末年始</small></div></article>
    </div></section>

    <section className="ideal-section">
      <div className="content-width ideal-heading"><div className="section-head light"><p>WHO WE WANT <span>求める人物像</span></p><h2>こんな人と<br />一緒に働きたい</h2></div><p className="ideal-lead">経験の有無よりも<br />成長したい気持ちと仕事に向き合う姿勢を大切にしています</p></div>
      <div className="content-width ideal-visual"><ImagePlaceholder className="ideal-photo" label="ここに社員の人物写真" note="おすすめ 現場で働く社員のまっすぐな表情が伝わる縦写真" /><div className="ideal-message"><p>経験は<br />入社してからでいい</p><span>先輩と一緒に現場を経験しながら<br />一つずつ確かな技術を身につけられます</span></div></div>
      <div className="content-width ideal-list"><article><b>01</b><div><small>AMBITION</small><h3>技術を身につけ<br />しっかり稼ぎたい</h3><p>未経験からでもスキルアップを目指し<br />前向きに挑戦できる方</p></div></article><article><b>02</b><div><small>TRUST</small><h3>挨拶や身だしなみを<br />大切にできる</h3><p>お客様先でも気持ちのよい対応を意識し<br />相手と誠実に向き合える方</p></div></article><article><b>03</b><div><small>FOCUS</small><h3>細かな仕事にも<br />真面目に取り組める</h3><p>正確さと集中力を大切にしながら<br />仲間と最後までやりきれる方</p></div></article></div>
    </section>

    <section className="job-info content-width" id="info"><div className="section-head"><p>JOB INFORMATION</p><h2>募集要項</h2></div><div className="job-table"><dl><dt>募集職種</dt><dd>通信設備の設計および現場調査作業員<br />通信設備の現場作業および土木作業員</dd></dl><dl><dt>雇用形態</dt><dd>正社員 試用期間3ヶ月</dd></dl><dl><dt>給与</dt><dd><strong>月給 220,000円〜450,000円</strong><small>経験 能力 資格等を考慮します</small></dd></dl><dl><dt>応募条件</dt><dd>18歳以上 普通自動車運転免許<br />経験不問 経験者および資格保有者優遇</dd></dl><dl><dt>勤務地</dt><dd>主に佐賀県内<br />事務所 佐賀県佐賀市鍋島二丁目5-21</dd></dl><dl><dt>勤務時間</dt><dd>設計 8時30分〜17時30分<br />現場 8時〜17時30分 または 8時30分〜18時</dd></dl><dl><dt>休日 休暇</dt><dd>職種および社内カレンダーによる<br />お盆 年末年始 GW</dd></dl></div><p className="job-note">掲載内容は採用情報の要約です 詳しい条件は面談時にご案内します</p></section>

    <section className="instagram-section"><div className="content-width"><div className="insta-heading"><div><p>FOLLOW OUR DAILY LIFE</p><h2>日々のジー テックは<br />Instagramで</h2></div><a href={instagramUrl} target="_blank" rel="noreferrer"><b>@gtecsaiko</b><span>公式Instagramを見る <Arrow /></span></a></div><div className="insta-grid"><ImagePlaceholder label="ここにInstagram写真 1" note="おすすめ 現場の様子" /><ImagePlaceholder label="ここにInstagram写真 2" note="おすすめ 社員の笑顔" /><ImagePlaceholder label="ここにInstagram写真 3" note="おすすめ 社内イベント" /><ImagePlaceholder label="ここにInstagram写真 4" note="おすすめ 会社の日常" /></div></div></section>

    <section className="final-entry"><ImagePlaceholder className="entry-image" label="ここに応募エリアの背景写真" note="おすすめ 若手社員がこちらを見て笑っている横長写真" /><div className="entry-shade" /><div className="entry-copy"><p>ENTRY</p><h2>まずは話を<br />聞いてみませんか</h2><span>応募前のちょっとした相談も歓迎します</span><div className="entry-buttons"><a href={contactUrl}>応募 お問い合わせ <Arrow /></a><a href="tel:0952375768">電話する 0952-37-5768</a></div></div></section>

    <footer><div className="footer-main"><a className="logo-area footer-logo" href="#top"><span className="logo-box">ここにロゴ</span><span><b>株式会社ジー テック</b><small>G-TEC CO LTD</small></span></a><div><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram @gtecsaiko <Arrow /></a><p>〒849-0937<br />佐賀県佐賀市鍋島2-5-21</p></div></div><div className="footer-bottom"><small>© G-TEC CO LTD ALL RIGHTS RESERVED</small><a href="#top">PAGE TOP ↑</a></div></footer>
    <a className="mobile-entry" href={contactUrl}>応募 お問い合わせ <Arrow /></a>
  </main>
}
