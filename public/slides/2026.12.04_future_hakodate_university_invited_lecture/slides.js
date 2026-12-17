// 公立はこだて未来大学 招待講義 · 2026.12.04
// Content, timing and speaker notes. Edit here; no build step needed.
// 【要確認】 in notes = details inferred for the draft — please check before the talk.

const asset = (name) => `assets/${name}`;
const source = (label, url) => ({ label, url });

const figure = (file, alt, caption, w, h, cls = '') =>
  `<figure class="photo ${cls} reveal"><div class="frame"><img src="${asset(file)}" alt="${alt}" width="${w}" height="${h}" loading="eager"></div>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;

const kicker = (num, label, period = '') =>
  `<div class="kicker reveal"><span class="num">${num}</span><span>${label}</span>${period ? `<span class="period">${period}</span>` : ''}</div>`;

const youtube = (id, title, caption) =>
  `<figure class="video reveal"><div class="video-frame" data-youtube="${id}" data-title="${title}" data-autoplay><img class="video-poster" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="${title}（動画のサムネイル）" width="480" height="360"><button class="play" data-play aria-label="動画を再生：${title}"><svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#cc785c"/><path d="M27 34V14l18 10z" fill="#fff"/></svg></button></div>${caption ? `<figcaption>${caption} · <a href="https://youtu.be/${id}" target="_blank" rel="noopener noreferrer">YouTube で開く</a></figcaption>` : ''}</figure>`;

const keyline = (text) => `<p class="keyline reveal">${text}</p>`;

// Journey stops shown in the footer (see deck.js for geometry).
export const stops = [
  { id: 'start', label: 'はじめに' },
  { id: 'school', label: '小・中・高' },
  { id: 'bachelor', label: '学部' },
  { id: 'master', label: '修士' },
  { id: 'work', label: '社会人' },
  { id: 'phd', label: '博士' },
  { id: 'med', label: '医療AI' },
  { id: 'sec', label: 'セキュリティ' },
  { id: 'startup', label: '起業', branch: true },
  { id: 'life', label: 'ビザ・子育て', branch: true },
  { id: 'pi', label: 'PIへ' },
  { id: 'goal', label: 'まとめ' }
];

export const slides = [
  // 1 ─────────────────────────────────────────────
  {
    title: 'AIで人を理解する、研究で世界を広げる',
    stop: 'start',
    minutes: 1,
    className: 'cover',
    html: `
      <div class="cover-text">
        <p class="cover-event reveal">公立はこだて未来大学 招待講義<span>2026.12.04（金）10:40–12:10 · 大講義室</span></p>
        <h1 class="reveal">AIで人を理解する、<br><span class="accent">研究で世界を広げる</span></h1>
        <p class="cover-sub reveal">〜 大学院・留学・ドイツでの研究者キャリア 〜</p>
        <div class="cover-tags reveal"><span class="tag t1">視線・身体</span><span class="tag t2">学びの支援</span><span class="tag t3">医療AI</span><span class="tag t4">ディープフェイク</span></div>
        <div class="cover-speaker reveal">
          <img src="${asset('dfki-logo.svg')}" alt="DFKI" width="84" height="70">
          <div><p class="name">渡邉 洸<span>Ko Watanabe, Dr.-Ing.</span></p>
          <p class="role">ドイツ人工知能研究センター（DFKI）シニア研究員</p></div>
        </div>
      </div>
      <div class="cover-visual reveal" role="img" aria-label="このスライドを開くQRコード">
        <div class="qr-card"><img src="${asset('qr-slides.svg')}" alt="" width="300" height="300"><p class="qr-title">スライドはこちら</p><p class="qr-url">ko-watanabe.github.io/slides</p><p class="qr-note">スマホでもそのまま見られます</p></div>
      </div>`,
    notes: [
      '（開始前）お招きいただいた先生・未来大の皆さんへのお礼。今日は約65分お話しし、残りを質疑にします。',
      'タイトルの「AIで人を理解する」は研究の話、「研究で世界を広げる」はキャリアの話。今日はこの2本立てです。',
      '画面の下には、今日の道のりと、私が今どこを歩いているかが常に表示されています。迷子にならないための地図です。',
      '右のQRコードから、このスライドを手元のスマホで開けます（スマホ用の表示に自動で切り替わります）。'
    ],
    cue: '下のフッターの「歩く人」を指して、今日の構成を一言で紹介する。',
    sources: [source('個人サイト', 'https://ko-watanabe.github.io/')]
  },

  // 2 ─────────────────────────────────────────────
  {
    title: 'はじめに · 自己紹介 · ご縁を大切に',
    stop: 'start',
    minutes: 4,
    html: `
      ${kicker('01', 'はじめに')}
      <h2 class="title reveal">はじめまして、渡邉 洸です</h2>
      <div class="intro-grid">
        <div class="profile-card reveal">
          <img class="profile-photo" src="/ko-watanabe.jpg" alt="渡邉 洸の写真" width="460" height="490">
          <div class="profile-body">
            <p class="profile-name">渡邉 洸 <span>Ko Watanabe, Dr.-Ing.</span></p>
            <ul class="aff">
              <li><b>DFKI</b> シニア研究員（ドイツ・カイザースラウテルン）</li>
              <li><b>NAIST</b> 客員助教</li>
              <li><b>大阪公立大学</b> 客員研究員</li>
              <li><b>LOGOT UG</b> CTO（デュッセルドルフ）</li>
            </ul>
            <div class="chips"><span>視線・身体</span><span>学びの支援</span><span>医療AI</span><span>ディープフェイク</span></div>
          </div>
        </div>
        <div class="where-panel">
          <p class="label reveal">Kaiserslautern ってどこ？</p>
          <div class="where-grid">
            <figure class="de-map reveal">
              <svg viewBox="0 0 387 440" role="img" aria-label="ドイツの地図。カイザースラウテルンはドイツ南西部、フランス国境の近く。">
                <image href="${asset('germany-base.svg')}" width="387" height="440"/>
                <defs><marker id="ah-map" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c6a64"/></marker></defs>
                <text x="218" y="236" class="m-country">ドイツ</text>
                <text x="14" y="424" class="m-neigh">フランス</text>
                <path d="M104 309 L14 326" class="m-arrow" marker-end="url(#ah-map)"/>
                <text x="8" y="345" class="m-small">パリへ直通</text>
                <text x="8" y="360" class="m-small">約2.5時間</text>
                <g class="m-city"><circle cx="303.8" cy="142.1" r="4.5"/><text x="312" y="146">Berlin</text></g>
                <g class="m-city"><circle cx="242.9" cy="374.5" r="4.5"/><text x="251" y="378">München</text></g>
                <g class="m-city"><circle cx="146.2" cy="269.8" r="4.5"/><text x="155" y="266">Frankfurt ✈</text></g>
                <g class="m-city teal"><circle cx="82.5" cy="210.6" r="5"/><text x="91" y="207">Düsseldorf</text><text x="91" y="222" class="m-sub">（起業した街）</text></g>
                <g class="m-kl"><circle class="ping" cx="115.7" cy="305.1" r="9"/><circle cx="115.7" cy="305.1" r="7.5"/><text x="128" y="328">Kaiserslautern</text><text x="128" y="345" class="m-sub">カイザースラウテルン</text></g>
              </svg>
            </figure>
            <ul class="where-facts">
              <li class="reveal"><b>場所</b><span>ドイツ南西部・ラインラント＝プファルツ州。フランス国境の近く</span></li>
              <li class="reveal"><b>規模</b><span>人口約10万人の大学町（RPTU・DFKI）</span></li>
              <li class="reveal"><b>交通</b><span>フランクフルトから電車で約1時間。パリへも高速鉄道で直通</span></li>
              <li class="reveal"><b>DFKI</b><span>DFKI の登記上の本拠地。ここで研究しています</span></li>
            </ul>
          </div>
        </div>
      </div>
      ${keyline('今日は「一本道ではない」研究者キャリアの一例をお話しします。')}`,
    notes: [
      '自己紹介。今はドイツ人工知能研究センター（DFKI）でシニア研究員。NAISTの客員助教、大阪公立大学の客員研究員、そしてデュッセルドルフの会社LOGOTのCTOもしています。',
      '研究テーマは「AIで人を理解する」。視線や身体の動きから人の状態を推定する技術、学びを支援するAI、医療AI、ディープフェイク検出まで広がっています。',
      '今いるのはカイザースラウテルン（Kaiserslautern）。ドイツ南西部、フランス国境の近くにある人口約10万人の大学町です。フランクフルトから電車で約1時間、パリへも高速鉄道で直通。DFKI の登記上の本拠地で、RPTU（大学）もあります。地図の緑の点は、起業したデュッセルドルフ。',
      'キャリアの中で一番大事にしてきたのが「ご縁」。2018年の修士時代のインターンでできたつながりが、2020年のSNSの投稿につながり、2021年のドイツ博士につながりました（この話は後半で）。',
      '【要確認】未来大とのご縁（招いてくださった先生とのつながり、函館との接点など）をここで一言入れると、会場との距離が縮まります。',
      '今日は「ロールモデル」ではなく、一つの実例として聞いてください。皆さんの道は皆さんのものです。'
    ],
    cue: '地図の赤い点を指して「ここに住んでいます」。会場に「行ったことある人？」と聞いてもよい。',
    sources: [
      source('個人サイト', 'https://ko-watanabe.github.io/'),
      source('note · DeNAからドイツ就労までの軌跡', 'https://note.com/ko_watanabe_note/n/nb30491bfbc3e')
    ]
  },

  // 2a ────────────────────────────────────────────
  {
    title: 'DFKI：社会で使われるAIをつくる研究所',
    stop: 'start',
    minutes: 1,
    html: `
      ${kicker('02', 'はじめに', 'DFKI')}
      <h2 class="title reveal">DFKI：社会で使われるAIをつくる研究所</h2>
      <div class="grid-2 dfki">
        <div>
          <p class="dfki-name reveal">ドイツ人工知能研究センター<span>German Research Center for Artificial Intelligence</span></p>
          <p class="lead reveal">応用を見据えた基礎研究から、技術移転、<br>実際に動くAIシステムの開発まで</p>
          <div class="dfki-stats">
            <div class="reveal"><b>1988</b><span>年にドイツで設立</span></div>
            <div class="reveal"><b>6</b><span>拠点 ＋ 2つのラボ ＋ 1つの支所</span></div>
          </div>
          <p class="site-list reveal"><span class="label">拠点</span>ベルリン・ブレーメン・カイザースラウテルン・オルデンブルク・オスナブリュック・ザールブリュッケン<br><span class="label">ラボ</span>ダルムシュタット・リューベック　<span class="label">支所</span>トリーア</p>
        </div>
        <div class="photo-col">
          ${figure('dfki-kaiserslautern.webp', 'カイザースラウテルンのDFKIの建物', 'DFKI カイザースラウテルン（登記上の本拠地）· 私の職場', 1600, 900, 'dfki-photo')}
        </div>
      </div>
      ${keyline('研究を「論文」で終わらせず、社会で使われる形まで届ける。')}`,
    notes: [
      'DFKI はドイツ人工知能研究センター。1988年に設立された、ドイツを代表するAIの研究所です。',
      '特徴は、応用を見据えた基礎研究から、企業への技術移転、実際に動くAIシステムの開発まで一貫して行うこと。研究成果をもとにしたスピンオフ企業も生まれています。',
      '拠点はベルリン・ブレーメン・カイザースラウテルン・オルデンブルク・オスナブリュック・ザールブリュッケンの6か所に、ダルムシュタットとリューベックのラボ、トリーアの支所。写真のカイザースラウテルンが登記上の本拠地で、私が働いている場所です。',
      '次の動画で、DFKI がどんな研究をしているかを100秒で見てもらいます。'
    ],
    cue: '写真を指して「ここが私の職場です」。手短に1分で次の動画へ。',
    sources: [
      source('DFKI', 'https://www.dfki.de/'),
      source('DFKI_Facts.pptx（組織・拠点）')
    ]
  },

  // 2a-video ──────────────────────────────────────
  {
    title: '100秒でわかるDFKI',
    stop: 'start',
    minutes: 2,
    html: `
      ${kicker('03', 'はじめに', 'DFKI')}
      <h2 class="title reveal">100秒でわかるDFKI</h2>
      <figure class="local-video reveal">
        <div class="lv-frame">
          <video preload="none" playsinline controls poster="../2026.10.28_korea_uni_invited_talk/assets/dfki-100-seconds-poster.webp" src="../2026.10.28_korea_uni_invited_talk/assets/dfki-100-seconds.mp4"></video>
        </div>
        <figcaption><span><b>見どころ：</b>研究が、街や工場、病院など人のいる現場とどうつながっているか</span><span>DFKI 公式映像 · 1:43 · <a href="../2026.10.28_korea_uni_invited_talk/assets/dfki-100-seconds.mp4" target="_blank" rel="noopener">別ウィンドウで開く ↗</a></span></figcaption>
      </figure>`,
    notes: [
      'DFKI 公式の紹介映像（約1分43秒、英語）を流します。▶ を押すと再生、スライドを移ると自動で止まります。',
      '見てほしいのは、研究の幅広さと、AI の周りに人や現場（工場・病院・街）があること。AI は研究室の中だけでなく、人の暮らしの中で使われてはじめて意味がある、という今日の話につながります。',
      '映像のあと一言：「こういう研究所で、私は人を理解する AI の研究をしています」。'
    ],
    cue: '動画は英語。再生前に「英語ですが、雰囲気を見てください」と一言。全編再生で約2分。',
    sources: [
      source('DFKI_Facts.pptx · 公式映像', '../2026.10.28_korea_uni_invited_talk/assets/dfki-100-seconds.mp4')
    ]
  },

  // 2b ────────────────────────────────────────────
  {
    title: 'ドイツといえば・・・？',
    stop: 'start',
    minutes: 2,
    html: `
      ${kicker('04', 'はじめに')}
      <h2 class="title reveal">ドイツといえば・・・？</h2>
      <div class="de-grid">
          <figure class="de-tile reveal"><img src="${asset('de-oktoberfest.jpg')}" alt="オクトーバーフェスト" loading="eager" style="object-position:50% 28%"><figcaption><b>オクトーバーフェスト</b><span>ミュンヘン · 1リットルのジョッキで乾杯</span></figcaption></figure>
          <figure class="de-tile reveal"><img src="${asset('de-towerbeer.jpg')}" alt="タワービール" loading="eager" style="object-position:50% 55%"><figcaption><b>タワービール</b><span>立命館大学 村尾研の学生たちと</span></figcaption></figure>
          <figure class="de-tile reveal"><img src="${asset('de-expo-pavilion.jpg')}" alt="万博のドイツパビリオン" loading="eager" style="object-position:62% 45%"><figcaption><b>万博のドイツパビリオン</b><span>大阪・関西万博「わ！ドイツ」</span></figcaption></figure>
          <figure class="de-tile reveal"><img src="${asset('de-expo-circular.jpg')}" alt="パビリオンのマスコット" loading="eager" style="object-position:50% 62%"><figcaption><b>パビリオンのマスコット</b><span>「サーキュラー」と一緒に</span></figcaption></figure>
          <figure class="de-tile reveal"><img src="${asset('de-xmas-market.jpg')}" alt="クリスマスマーケット" loading="eager" style="object-position:50% 40%"><figcaption><b>クリスマスマーケット</b><span>フランクフルト · レーマー広場</span></figcaption></figure>
          <figure class="de-tile reveal"><img src="${asset('de-feuerzangenbowle.jpg')}" alt="フォイアーツァンゲンボウレ" loading="eager" style="object-position:50% 47%"><figcaption><b>フォイアーツァンゲンボウレ</b><span>ラム酒に火をつけるホットワイン</span></figcaption></figure>
      </div>
      ${keyline('研究だけじゃない。暮らしそのものが、新しい発見の連続。')}`,
    notes: [
      'ドイツといえば何を思い浮かべますか？（会場に一言聞く：ビール、ソーセージ、サッカー、車……）',
      'オクトーバーフェスト：ミュンヘンの世界最大級のビール祭り。1リットルのジョッキで、世界中から来た人と乾杯します。',
      'タワービール：立命館大学の村尾研の学生たちがドイツに来たときに。日本の大学との交流も、ドイツでの楽しみの一つです。',
      '大阪・関西万博のドイツパビリオン「わ！ドイツ」と、マスコットの「サーキュラー」。日本にいながらドイツとつながる場面もありました。',
      'クリスマスマーケット：冬のドイツの風物詩。フランクフルトのレーマー広場は特に有名で、ラム酒に火をつけるホットワイン「フォイアーツァンゲンボウレ」が名物です。',
      '研究の話の前に、「ドイツで暮らすって楽しそう」と感じてもらうためのスライド。2分で軽く。'
    ],
    cue: '会場に「ドイツといえば？」と聞いてから写真を見せる。テンポよく2分。',
    sources: []
  },

  // 3 ─────────────────────────────────────────────
  {
    title: '小学校 → 中学校 → 高校',
    stop: 'school',
    door: { kicker: 'CAREER PATH', title: 'ここから、キャリアパスの話', sub: '小学校から、いまの研究者生活まで' },
    minutes: 4,
    html: `
      ${kicker('05', '小学校 → 中学校 → 高校', '2002 – 2012')}
      <h2 class="title reveal">3つの国で過ごした学校生活</h2>
      <div class="country-row">
        <article class="country reveal">
          <p class="where"><span class="cc">TH</span>バンコク · タイ</p>
          <p class="years">2002 – 2005</p>
          <h3>American School of Bangkok</h3>
          <p>英語で授業を受ける毎日。<br>言葉より先に、友達ができた</p>
        </article>
        <span class="hop reveal" aria-hidden="true">→</span>
        <article class="country reveal">
          <p class="where"><span class="cc">JP</span>東京 · 日本</p>
          <p class="years">2006 – 2009</p>
          <h3>成蹊中学校・高等学校</h3>
          <p>日本の中学校生活へ。<br>今度は「日本の当たり前」を学ぶ</p>
        </article>
        <span class="hop reveal" aria-hidden="true">→</span>
        <article class="country reveal">
          <p class="where"><span class="cc">CN</span>北京 · 中国</p>
          <p class="years">2010 – 2012</p>
          <h3>BISS International School</h3>
          <p>国際学校で高校を卒業。<br>多国籍のクラスメイトと過ごす</p>
        </article>
      </div>
      <div class="takeaways">
        <p class="label reveal">この時期に身についたこと</p>
        <div class="take-row">
          <span class="reveal">英語で学ぶことへの抵抗のなさ</span>
          <span class="reveal">「違い」を面白がる感覚</span>
          <span class="reveal">新しい環境に飛び込む経験</span>
        </div>
      </div>
      ${keyline('環境が変わることに慣れた10代。これが、のちの海外への一歩を軽くした。')}`,
    notes: [
      '親の仕事の関係で、タイ・日本・中国と3つの国で学校生活を送りました（バンコク→東京→北京）。',
      '【要確認】小学校（日本／バンコク）の区切りと、各国でのエピソード（英語が分からなかった最初の日、日本に戻った時のギャップ、北京での高校生活など）を1つずつ入れてください。スライドの各カードの2行目は仮の文言です。',
      'ポイントは「海外経験があったから特別」ではなく、環境が変わる経験を何度もしたことで、「新しい場所に行くこと」へのハードルが下がったこと。',
      '皆さんも、引っ越し、部活、大学入学など、環境が変わる経験をしているはず。それは海外に出るときにも効いてきます。'
    ],
    cue: '前のスライドから進むと扉が開くトランジション。「ここからキャリアの話です」と一言添えてから、3カードを左から順に。',
    sources: [source('個人サイト · Education', 'https://ko-watanabe.github.io/')]
  },

  // 4 ─────────────────────────────────────────────
  {
    title: '学部生 · 機械工学に進学',
    stop: 'bachelor',
    minutes: 2,
    html: `
      ${kicker('06', '学部生', '2013 – 2017')}
      <h2 class="title reveal">機械工学に進学</h2>
      <div class="grid-2 even me">
        <div>
          <p class="lead reveal">東京農工大学 工学部 機械システム工学科</p>
          <div class="me-cards">
            <article class="reveal"><span>01</span><h3>自動車に興味を持って進学</h3></article>
            <article class="reveal"><span>02</span><h3>力学・流体・熱力・電子工学などを学ぶ</h3></article>
            <article class="reveal"><span>03</span><h3>人体力学とヒューマノイドの研究室に所属</h3></article>
            <article class="reveal"><span>04</span><h3>卒論で床反力計を用いた座位時のラジオ体操行動認識に従事</h3></article>
          </div>
        </div>
        <div>
          <div class="lab-card reveal">
            <img src="${asset('prof-venture.jpg')}" alt="ベンチャー・ジェンチャン先生" width="320" height="320">
            <div><span class="label">研究室</span><h3>ベンチャー・ジェンチャン研究室</h3><p>人体力学・ヒューマノイド</p></div>
          </div>
          <div class="tuat-photos">
            ${figure('tuat-award.jpg', '卒業論文の中間発表で優秀賞を受け取る', '<b>卒論中間発表 優秀賞</b>', 2048, 1365, 'award')}
            ${figure('tuat-graduation.jpg', '卒業式の日に研究室のメンバーと', '卒業の日、研究室のみんなと', 960, 720, 'grad')}
          </div>
        </div>
      </div>
      ${keyline('キャリアの出発点は「ものづくり」でした。')}`,
    notes: [
      '学部は東京農工大学の工学部、機械システム工学科に進学しました。きっかけは自動車への興味です。',
      '機械工学では、力学・流体・熱力に加えて電子工学なども学びました。手を動かしてものを作る経験が、今の研究の土台になっています。',
      '研究室はベンチャー・ジェンチャン先生の研究室で、人体力学とヒューマノイドの研究室に所属。人の身体の動きをロボットとつなげる研究に触れました。',
      '卒業論文の中間発表では優秀賞をいただきました。右下は卒業の日、研究室のみんなとの写真です。',
      '卒業論文では、床反力計を使って、座った状態でのラジオ体操の動きを認識する研究に取り組みました。人の身体の動きをセンサで捉える、という今の研究につながる原点です。',
      '【要確認】優秀賞をもらったときのエピソードがあれば一言。'
    ],
    cue: '次のスライドで「なぜ情報へ移ったか」を話すので、ここでは機械工学での経験に集中する。',
    sources: [source('個人サイト · Education', 'https://ko-watanabe.github.io/')]
  },

  // 4b ────────────────────────────────────────────
  {
    title: '学部生 · 機械工学から情報とAIへ',
    stop: 'bachelor',
    minutes: 2,
    html: `
      ${kicker('07', '学部生 → 大学院へ', '2016 – 2017')}
      <h2 class="title reveal">機械工学から、情報とAIの世界へ</h2>
      <div class="grid-2 even">
        <div>
          <div class="jump reveal">
            <div class="jump-box"><span class="label">出発点</span><h3>機械工学</h3><p>ものづくり・力学・制御</p></div>
            <div class="jump-arrow"><span>人の動きへの興味</span></div>
            <div class="jump-box hot"><span class="label">次の一歩</span><h3>情報・AI</h3><p>センシング・機械学習</p></div>
          </div>
          <ul class="dots">
            <li class="reveal"><b>きっかけ</b><span>周りの車好きに圧倒され自動車メーカ就職は辞め、また、研究室で「人の動き」をデータで扱い、情報の面白さに出会う</span></li>
            <li class="reveal"><b>進路</b><span>就職か、大学院か。迷った末に<strong>他大学の大学院</strong>へ</span></li>
            <li class="reveal"><b>進学先</b><span>奈良先端科学技術大学院大学（NAIST）情報科学</span></li>
          </ul>
        </div>
        <div class="message-card reveal">
          <p class="label">学部生のみなさんへ</p>
          <h3>専門は「変えて」いい</h3>
          <p>大学院では、学部と違う分野に進むこともできます。私は機械工学から、学部を持たない大学院大学（NAIST）の情報科学へ進みました。</p>
          <p>学部で学んだ「ものづくり」や「身体の動き」の視点は、のちの研究で別の形で生きてきました。</p>
        </div>
      </div>
      ${keyline('学部の専門は「出発点」。ゴールではない。')}`,
    notes: [
      '機械工学の研究室で人の動きを扱ううちに、データやセンシング、情報の側に興味が移っていきました。',
      'きっかけは2つ。自動車が好きで機械に進んだものの、周りの車好きの熱量に圧倒され、自動車メーカーへの就職はやめることに。そして研究室で「人の動き」をデータで扱ううちに、情報の面白さに出会いました。',
      '進路では、就職か大学院かで迷いました。最終的に、分野を変えて他大学の大学院（NAIST）へ。NAISTは学部を持たない大学院大学で、いろいろなバックグラウンドの学生が集まります。',
      '未来大の皆さんは既に情報系ですが、「大学院で少し違う分野に寄せる」「他大学の研究室に行く」という選択肢もあることを伝えたい。'
    ],
    cue: '会場に「大学院進学を考えている人？」と挙手で聞いてもよい。',
    sources: [source('個人サイト · Education', 'https://ko-watanabe.github.io/')]
  },

  // 5 ─────────────────────────────────────────────
  {
    title: '修士生',
    stop: 'master',
    minutes: 4,
    html: `
      ${kicker('08', '修士生', '2017 – 2019')}
      <h2 class="title reveal">大学院で、研究と世界が一気に広がった</h2>
      <div class="grid-2">
        <div>
          <p class="lead reveal">奈良先端科学技術大学院大学（NAIST）情報科学 · ユビキタスコンピューティング研究室</p>
          <div class="stack">
            <article class="row-card reveal"><span class="tag-s">研究</span><div><h3>センサで、人の行動と状態を理解する</h3><p>「人を理解するAI」の原点</p></div></article>
            <article class="row-card reveal"><span class="tag-s teal">留学</span><div><h3>トビタテ！留学JAPAN でドイツへ</h3><p>DFKI（カイザースラウテルン）で研究インターン · 2018</p></div></article>
            <article class="row-card reveal"><span class="tag-s amber">企業</span><div><h3>楽天でエンジニアとして就業経験</h3><p>研究と開発、両方を体験 · 2018</p></div></article>
          </div>
        </div>
        <div class="photo-col">
          ${figure('mentors.jpg', '大学院の指導教員とドイツの研究所長と', '大学院の指導教員と、ドイツの研究所長と', 675, 233, 'wide')}
          ${figure('tobitate.jpg', 'トビタテ！留学JAPANの仲間たち', 'トビタテ！留学JAPAN の仲間と', 1024, 492)}
        </div>
      </div>
      ${keyline('修士の2年間は「試してみる」のに最高の期間。')}`,
    notes: [
      'NAISTでは安本先生・荒川先生のユビキタスコンピューティング研究室へ。センサで人の行動や状態を理解する研究に出会い、研究の面白さに目覚めました。',
      '【要確認】修士研究の具体的なテーマ（何をセンシングして何を推定したか）と、初めての学会発表・国際学会の経験があれば一言。',
      '2018年、トビタテ！留学JAPANの奨学金でドイツのDFKIへ研究インターン。ここで出会った人たちが、3年後の博士につながります。',
      '同じ年に楽天でエンジニアとしても働きました。研究とプロダクト開発、両方を体験したことが「次は企業で働いてみよう」という判断につながりました。',
      '大学院は「研究するところ」であると同時に、留学・インターン・学会など、世界に出ていく入口でもあります。'
    ],
    cue: '写真の「指導教員とドイツの研究所長」が、後のスライドの伏線になることを予告。',
    sources: [
      source('トビタテ！留学JAPAN', 'https://tobitate-mext.jasso.go.jp/'),
      source('note · DeNAからドイツ就労までの軌跡', 'https://note.com/ko_watanabe_note/n/nb30491bfbc3e')
    ]
  },

  // 5b ────────────────────────────────────────────
  {
    title: '修士の研究 · HyperMind Builder',
    stop: 'master',
    minutes: 4,
    html: `
      ${kicker('09', '修士の研究', 'NAIST × DFKI')}
      <h2 class="title reveal">視線で変わる教科書を、誰でも作れるように</h2>
      <div class="grid-2 hm">
        <div>
          <div class="callout reveal"><span class="label">HyperMind（DFKI）</span><p>読み手の<b>視線や行動に合わせて内容が変わる</b>、インテリジェントなデジタル教科書</p></div>
          <div class="stack">
            <article class="row-card reveal"><span class="tag-s">課題</span><div><h3>作るにはプログラミングが必要だった</h3><p>先生が自分で教材を作るのは難しい</p></div></article>
            <article class="row-card reveal"><span class="tag-s teal">提案</span><div><h3>HyperMind Builder</h3><p>ドラッグ＆ドロップのGUIで、専門知識がなくても視線インタラクティブな教材を作成</p></div></article>
            <article class="row-card reveal"><span class="tag-s amber">発表</span><div><h3>UbiComp 2018 Adjunct ほか</h3><p>国際学会（シンガポール）· インタラクション 2019 · 修士論文</p></div></article>
          </div>
        </div>
        <div class="hm-video">
          ${youtube('mTH6I2BYxPA', 'HyperMind Builder: Pervasive User Interface to Create Intelligent Interactive Documents', 'HyperMind Builder デモ動画')}
        </div>
      </div>
      ${keyline('人の視線で、教材が変わる。「人を理解するAI」の出発点。')}`,
    notes: [
      '修士で取り組んだのが HyperMind Builder。DFKI の HyperMind プロジェクトは、読み手の視線や行動に応じて内容が変わる「インテリジェントなデジタル教科書」を研究していました。',
      'ただ、そういう教材を作るには実装の知識が必要で、先生が自分で作るのは難しい。そこで、プログラミング不要のGUIで誰でも作れるツールを作りました。中央に本文、両側に画像などのコンテンツを置き、ドラッグ＆ドロップで配置。視線イベント（注視したら表示する、など）と結びつけます。',
      'DFKI（石丸さん・Dengel先生）と NAIST（荒川先生）の共同研究で、UbiComp 2018 の Adjunct（シンガポール）に採択、国内ではインタラクション 2019 で発表、修士論文にもなりました。',
      'トビタテで行ったドイツでの研究が、そのまま修士研究になり、国際学会につながった。インターンは「お試し」ではなく、本気の研究のチャンスです。',
      '【要確認】UbiComp でご自身が発表したか／デモの様子など、エピソードがあれば。'
    ],
    cue: '左の「課題 → 提案」を話してから、右の動画はスライドを開くと消音で自動再生・ループ（別スライドへ移ると停止）。音を出すときは動画のスピーカーをクリック。動画をクリックした後は矢印キーが動画に取られるので、スライドの余白をクリックしてから進める。',
    sources: [
      source('HyperMind Builder · UbiComp 2018 Adjunct · DFKI', 'https://dfki.de/web/forschung/projekte-publikationen/publikation/10189'),
      source('HyperMind Builder · インタラクション 2019 (3B-20)', 'https://www.interaction-ipsj.org/proceedings/2019/data/pdf/3B-20.pdf'),
      source('デモ動画 · YouTube', 'https://youtu.be/mTH6I2BYxPA')
    ]
  },

  // 6 ─────────────────────────────────────────────
  {
    title: '社会人',
    stop: 'work',
    minutes: 5,
    html: `
      ${kicker('10', '社会人', '2019 – 2021')}
      <h2 class="title reveal">企業エンジニアとして働いて見えたこと</h2>
      <div class="grid-3-photos">
        <div>
          <p class="lead reveal">DeNA · ライブ配信アプリ「Pococha」のソフトウェアエンジニア</p>
          <ul class="dots">
            <li class="reveal"><b>チーム開発</b><span>見積もり・レビュー・プロダクト視点</span></li>
            <li class="reveal"><b>選び方</b><span>事業より「この人と働きたい」でチームを選んだ</span></li>
            <li class="reveal"><b>複業</b><span>機械学習エンジニアやiOS講師にも挑戦</span></li>
          </ul>
          <ol class="mini-steps">
            <li class="reveal"><b>2020</b>コロナ禍で、原則リモートに</li>
            <li class="reveal"><b>2020秋</b>「どこでも良いなら、海外に住みたい」</li>
            <li class="reveal"><b>2021.3</b>博士の募集に連絡し、ドイツへ</li>
          </ol>
        </div>
        <div class="photo-col">
          ${figure('dena-friends.jpg', 'DeNAの同期と', '同期・仲間との時間', 1200, 800)}
          ${figure('nanba-1on1.jpg', '南場さん（DeNA代表）とのオンライン1on1', '南場さん（DeNA代表）との1on1', 1024, 569)}
        </div>
        ${figure('dm-ishimaru.jpg', '石丸さんの博士募集の投稿とメッセージ', 'きっかけは、すぐの一言連絡', 964, 1184, 'tall contain')}
      </div>
      ${keyline('瞬間を大事に、「やってみたい」を大切に。')}`,
    notes: [
      '修士修了後はDeNAへ。ライブ配信アプリPocochaのエンジニアとして、チームでプロダクトを作る経験を積みました。',
      'チーム選びは「この人素敵だな」と思える人がいるところ、という直感。結果的に成長できる環境でした。',
      '2020年、コロナ禍で原則リモートに。「出社しなくていいなら京都に住む」という同期を見て、「どこでも良いなら海外に住みたい」とスイッチが入りました。',
      'そんな時、石丸さん（NAIST時代のご縁）の「DFKIで働きながらPhDを」という投稿を見て、すぐに連絡。インターン先だったこともあり、話はスムーズに進みました。',
      '上長には「ドイツはわからんなぁ、でも行きたいなら行くのが良いでしょ」と背中を押してもらいました。',
      '社会人経験は遠回りではなく、博士生活でも「納期」「チーム」「プロダクト視点」として効いています。'
    ],
    cue: '右の縦長スクリーンショット（DM）を指して「行動はその日のうちに」を強調。',
    sources: [source('note · DeNAからドイツ就労までの軌跡', 'https://note.com/ko_watanabe_note/n/nb30491bfbc3e')]
  },

  // 7 ─────────────────────────────────────────────
  {
    title: '博士生',
    stop: 'phd',
    minutes: 3,
    html: `
      ${kicker('11', '博士生', '2021 – 2024')}
      <h2 class="title reveal">ドイツで、研究員として博士をとる</h2>
      <div class="grid-2 phd">
        <div>
          <div class="model reveal">
            <div><span class="label">雇用</span><h3>DFKI 研究員</h3><p>給与をもらって研究</p></div>
            <span class="plus">＋</span>
            <div><span class="label">学位</span><h3>RPTU 博士課程</h3><p>Kaiserslautern-Landau</p></div>
            <span class="plus">＝</span>
            <div class="hot"><span class="label">約3年</span><h3>Dr.-Ing.</h3><p>2024年11月 公聴会</p></div>
          </div>
          <p class="thesis reveal"><span class="label">博士論文</span>Accelerating Knowledge Transfer by Sensing and Actuating Social-Cognitive States<small>人の社会的・認知的な状態を「センシング」し、「働きかける」ことで、知識の伝達を加速する</small></p>
          <p class="label reveal" style="margin-top:18px">博士とその後の研究 ― 3つの流れ</p>
          <ol class="tracks">
            <li class="reveal"><b>1</b><div><h3>表情から、会議の「集中度」を測って返す</h3><p>EnGauge → Metacognition-EnGauge</p></div></li>
            <li class="reveal"><b>2</b><div><h3>Webカメラだけで、瞳孔を測る</h3><p>EyeDentify → PupilSense → 超解像で精度向上</p></div></li>
            <li class="reveal"><b>3</b><div><h3>人の思考に合わせ、生成AIで読書体験を高める</h3><p>GenAIReading</p></div></li>
          </ol>
        </div>
        <div class="photo-col">
          ${figure('lecycl.jpg', 'LeCyclの教育サイクルと実験環境', 'LeCycl：Perceive / Master / Transfer の学びのサイクル', 1200, 425, 'chart')}
          ${figure('phd-defense.jpg', '博士論文の公聴会を終えて、指導教員・審査員と', '2024年11月22日、博士論文の公聴会を終えて', 1024, 993, 'defense')}
        </div>
      </div>
      ${keyline('博士は「学生」であり「研究者」。給与をもらいながら学位をとる道もある。')}`,
    notes: [
      '2021年3月にドイツへ。DFKIに研究員として雇用され、並行してRPTU Kaiserslautern-Landauの博士課程に在籍。指導はDengel教授と石丸准教授。2024年11月22日に公聴会を終え、博士（Dr.-Ing.）を取得しました。',
      'ドイツ（特にDFKIのような研究所）では、博士学生が「雇用された研究員」として給与をもらうモデルが一般的。日本の「学費を払う博士学生」のイメージとはかなり違います。',
      '博士論文のテーマは「人の社会的・認知的な状態をセンシングし、働きかけることで、知識の伝達を加速する」。日独仏のLeCyclプロジェクトの中の研究です。',
      'ここから3つの流れを順番に紹介します：①表情から集中度、②Webカメラで瞳孔、③生成AIで読書体験を高める。',
      '国際学会（CHI、ETRA、Augmented Humans、UbiComp/ISWCなど）で発表・査読・運営に関わる中で、世界中の研究者と知り合いになれたのが博士で得た一番の財産です。',
      '【要確認】国際学会で印象に残ったエピソード（初めての英語発表、懇親会での出会い等）を1つ入れると、概要の「国際学会での発表・交流」に対応できます。'
    ],
    cue: '制度の説明は手短に。3つの流れを地図として見せて、次のスライドへ。',
    sources: [
      source('note · ドイツで博士（工学）を取得した話', 'https://note.com/ko_watanabe_note/n/n622b5a205a9d'),
      source('博士論文 · RPTU KLUEDO', 'https://kluedo.ub.rptu.de/files/8536/manuscript.pdf'),
      source('Google Scholar', 'https://scholar.google.com/citations?user=AluAUmEAAAAJ')
    ]
  },

  // 7a ────────────────────────────────────────────
  {
    title: '博士の研究① EnGauge → Metacognition-EnGauge',
    stop: 'phd',
    minutes: 5,
    html: `
      ${kicker('12', '博士の研究 ①', '2023 – 2024')}
      <h2 class="title reveal">表情から「エンゲージメント」を測り、会議に返す</h2>
      <div class="evo">
        <section class="evo-step reveal">
          <p class="step-no">STEP 1 · 測る</p>
          <h3>EnGauge <span>IEEE Access 2023</span></h3>
          <ul class="mini">
            <li><b>Webカメラだけ</b>で、会議参加者の集中度（高・中・低）を推定</li>
            <li>24名の学生がロールプレイで3段階を演じたデータで学習</li>
            <li>事前学習済み MobileNetV2 で <b class="num">F1 0.92</b></li>
          </ul>
          ${figure('r-engauge-ui.jpg', 'EnGaugeの画面：ゲージと、モデルが注目した顔の領域', '上：集中度・低 / 下：高（右はモデルの注目領域）', 1040, 679, 'chart engauge')}
        </section>
        <div class="evo-arrow reveal" aria-hidden="true"><span>返す</span></div>
        <section class="evo-step hot reveal">
          <p class="step-no">STEP 2 · 返す</p>
          <h3>Metacognition-EnGauge <span>Augmented Humans 2024</span></h3>
          ${youtube('5j97lwmr0N0', 'Metacognition-EnGauge: Understanding Self-and-Group Engagement Levels', '会議中、自分／全員の集中度をゲージで表示（デモ動画）')}
        </section>
      </div>
      ${keyline('測るだけで終わらせない。結果を返すと、人の行動が変わる。')}`,
    notes: [
      'コロナ禍で会議がオンラインになり、「相手が聞いているか分からない」という問題が出てきました。そこで、Webカメラの映像だけで会議参加者の集中度を推定する EnGauge を作りました。',
      'データ集めが工夫のしどころ。24名の学生に、高（話すことだけに集中）、中（話しながらメモ）、低（会話を無視して資料を読む）をロールプレイしてもらい、ラベル付きの映像を集めました。',
      'ImageNet で事前学習された MobileNetV2 を使って高・中・低の3分類。平均F1は0.92。右の顔の色は、モデルが顔のどこに注目したかの可視化（Grad-CAM）です。',
      '次に「測った結果を本人に返したらどうなるか」を調べたのが Metacognition-EnGauge。会議中に、自分の集中度だけ、または全員の集中度をゲージで表示します。',
      '18名（3人1組）で、「暑い国と寒い国、住むならどっち？」のような議論を10分ずつ、表示なし／自分／全員の3条件で比較。平均の集中度は「自分」表示が最も高く、好まれたのは「全員」表示（11名）でした。「ゲージが下がったら話そうとした」という声も。',
      '一方で「議論とゲージの両方に集中するのは難しい」という声もあり、UIの見せ方が次の課題になりました。'
    ],
    cue: '左（測る）→ 右（返す）の順に。右の動画はスライドを開くと消音で自動再生・ループ。実験結果（自分表示で集中度が最も高く、好まれたのは全員表示）は口頭で。',
    sources: [
      source('EnGauge · IEEE Access 2023', 'https://doi.org/10.1109/ACCESS.2023.3279428'),
      source('Metacognition-EnGauge · AHs 2024', 'https://doi.org/10.1145/3652920.3653054'),
      source('博士論文 4.2 / 5.2 節（図の出典）', 'https://kluedo.ub.rptu.de/files/8536/manuscript.pdf'),
      source('デモ動画 · YouTube', 'https://youtu.be/5j97lwmr0N0')
    ]
  },

  // 7b ────────────────────────────────────────────
  {
    title: '博士の研究② EyeDentify → PupilSense → 超解像',
    stop: 'phd',
    minutes: 5,
    html: `
      ${kicker('13', '博士の研究 ②', '2024 –')}
      <h2 class="title reveal">高価な機器なしで、Webカメラで瞳孔を測る</h2>
      <p class="lead reveal">瞳孔の大きさは、認知負荷や感情の手がかり。でも測るには Tobii などの<b>専用のアイトラッカー</b>が必要だった。</p>
      <div class="chain3">
        <article class="reveal">
          <p class="step-no">STEP 1 · データ</p>
          <h3>EyeDentify</h3>
          <p class="venue">データセット · 2024</p>
          <p>Webカメラの目の画像と、アイトラッカーで測った瞳孔径をペアで収録</p>
          <div class="nums"><span><b>51</b>名</span><span><b>212,073</b>フレーム</span></div>
          <p class="small">画面の色を変えて瞳孔の大きさを変化させるWebアプリ「ChameleonView」で収録</p>
        </article>
        <span class="chain-arrow reveal" aria-hidden="true">→</span>
        <article class="reveal hot">
          <p class="step-no">STEP 2 · アプリ</p>
          <h3>PupilSense</h3>
          <p class="venue">ETRA 2025 · <b>Best Short Paper</b></p>
          <p>画像や動画をアップロードするだけで、左右の瞳孔径を推定するWebアプリ</p>
          <p class="small">モデルの注目領域の可視化、瞳孔径のグラフ、まばたき検出まで</p>
        </article>
        <span class="chain-arrow reveal" aria-hidden="true">→</span>
        <article class="reveal next">
          <p class="step-no">STEP 3 · 精度を上げる</p>
          <h3>超解像で、目を鮮明に</h3>
          <p class="venue">ICAART 2025</p>
          <p>Webカメラの小さな目の画像を、超解像AIで拡大してから推定すると精度が向上</p>
          <p class="small">GFPGAN・HAT など複数の手法を比較。手法と倍率の選び方が重要</p>
        </article>
      </div>
      <div class="pupil-figs three">
        <figure class="photo chart diagram reveal"><div class="frame">
          <svg class="setup-svg" viewBox="0 0 520 172" role="img" aria-label="Tobii アイトラッカーで瞳孔径の正解値を、Webカメラで顔画像を、同時に記録して時刻で同期する図">
            <defs>
              <marker id="ah-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f8a78"/></marker>
              <marker id="ah-prim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#cc785c"/></marker>
            </defs>
            <!-- participant -->
            <circle cx="40" cy="70" r="15" fill="#141413"/>
            <path d="M14 122 Q40 90 66 122 Z" fill="#141413"/>
            <path d="M58 68 L150 70" stroke="#8e8b82" stroke-width="1.6" stroke-dasharray="3 4"/>
            <text x="40" y="142" text-anchor="middle" class="t-s">参加者</text>
            <!-- monitor with colour screen (ChameleonView) -->
            <rect x="150" y="30" width="130" height="84" rx="6" fill="#2b2a27"/>
            <g transform="translate(157 37)">
              <rect width="17" height="70" fill="#ffffff"/><rect x="17" width="16" height="70" fill="#111"/><rect x="33" width="17" height="70" fill="#e0453a"/>
              <rect x="50" width="16" height="70" fill="#2f5fd0"/><rect x="66" width="17" height="70" fill="#f2d33b"/><rect x="83" width="16" height="70" fill="#2f9a4a"/><rect x="99" width="17" height="70" fill="#8a8a8a"/>
            </g>
            <rect x="205" y="122" width="20" height="10" fill="#2b2a27"/><rect x="188" y="131" width="54" height="5" rx="2" fill="#2b2a27"/>
            <text x="215" y="151" text-anchor="middle" class="t-b prim">Tobii · 90 Hz</text>
            <text x="215" y="167" text-anchor="middle" class="t-s">画面の色を変えて瞳孔の大きさを変化</text>
            <!-- webcam -->
            <circle cx="215" cy="33.5" r="3.6" fill="#5db8a6" stroke="#fff" stroke-width="1.2"/>
            <text x="215" y="20" text-anchor="middle" class="t-b teal">Webカメラ · 30 fps</text>
            <!-- Tobii -->
            <rect x="172" y="114" width="86" height="8" rx="3" fill="#cc785c"/>
            <!-- paths to outputs -->
            <path d="M219 33 C275 33 285 40 326 40" fill="none" stroke="#2f8a78" stroke-width="2" marker-end="url(#ah-teal)"/>
            <path d="M258 118 C290 118 295 128 326 128" fill="none" stroke="#cc785c" stroke-width="2" marker-end="url(#ah-prim)"/>
            <!-- output A: face / eye images -->
            <rect x="330" y="10" width="182" height="58" rx="10" fill="#dcefea"/>
            <text x="342" y="30" class="t-b teal">顔・目の画像</text>
            <g transform="translate(352 46)"><ellipse rx="13" ry="7" fill="#fff" stroke="#2b2a27" stroke-width="1.4"/><circle r="4.6" fill="#3b5a7a"/><circle r="2" fill="#111"/></g>
            <g transform="translate(386 46)"><ellipse rx="13" ry="7" fill="#fff" stroke="#2b2a27" stroke-width="1.4"/><circle r="4.6" fill="#3b5a7a"/><circle r="2" fill="#111"/></g>
            <text x="410" y="50" class="t-s">→ 入力</text>
            <!-- output B: ground-truth pupil diameter -->
            <rect x="330" y="100" width="182" height="58" rx="10" fill="#f2dcd1"/>
            <text x="342" y="119" class="t-b prim">瞳孔径（正解値・mm）</text>
            <polyline points="342,145 356,140 368,147 380,136 392,141 404,131 416,138 428,134 440,143 452,137" fill="none" stroke="#a9583e" stroke-width="2"/>
            <text x="460" y="144" class="t-s">→ 正解</text>
            <!-- sync -->
            <path d="M421 70 L421 98" stroke="#141413" stroke-width="1.6" marker-start="url(#ah-prim)" marker-end="url(#ah-prim)"/>
            <rect x="430" y="75" width="78" height="20" rx="10" fill="#141413"/>
            <text x="469" y="89" text-anchor="middle" class="t-sync">時刻で同期</text>
          </svg></div><figcaption>EyeDentify：Tobii で瞳孔径（正解値）、Webカメラで顔画像を同時に記録</figcaption></figure>
        ${figure('pupilsense.jpg', 'PupilSenseのアプリケーション画面', 'PupilSense：推定結果をグラフで確認', 1172, 756, 'top')}
        ${figure('r-pupil-sam2-demo.jpg', '瞳孔セグメンテーションのデモ画面。超解像なし（Raw）では瞳孔をうまく切り出せず、CodeFormerで2倍・4倍にすると瞳孔がきれいに切り出される', '超解像なし（左）は瞳孔を切り出せず、超解像後はきれいに切り出せる（SAM2）', 1342, 486, 'chart eyes')}
      </div>
      ${keyline('データ → アプリ → 精度向上へ。一つの問いを、何年もかけて育てる。')}`,
    notes: [
      '瞳孔の大きさは、認知負荷や感情などを知る手がかりになります。でも普通は Tobii のような専用のアイトラッカーが必要で、高価で、使える場所が限られます。',
      'STEP 1 は EyeDentify というデータセット。Webカメラの目の画像と、アイトラッカーで測った瞳孔径をペアで集めました。51名、約21万フレーム。画面の色（白・黒・赤・青など）を変えて瞳孔の大きさを変化させる ChameleonView というWebアプリを自作して収録しました。下の図のように、Tobii（90 Hz）で瞳孔径の正解値を、Webカメラ（30 fps）で顔画像を同時に記録し、時刻で同期してペアにしています。',
      'STEP 2 は PupilSense。画像や動画をアップロードするだけで、左右の瞳孔径を推定し、モデルがどこを見ているかの可視化やまばたき検出まで行うWebアプリです。ETRA 2025 で Best Short Paper をいただきました。同僚の Brian との雑談から始まった研究です。',
      'STEP 3 は精度向上（ICAART 2025）。Webカメラの目の画像は小さく粗いので、超解像AIで拡大してから推定すると精度が上がることを示しました。GFPGAN や HAT など複数の手法を比べると、手法と倍率の選び方が結果を大きく左右します。右下はデモ画面で、超解像なし（Raw）では SAM2 が瞳孔をうまく切り出せず、超解像後はきれいに切り出せる様子です（px の値は拡大倍率に比例して大きくなるので、数値そのものより切り出しの形を見てもらう）。',
      'ポイント：データセット → アプリ → 次世代と、一つの問いを数年かけて育てている。研究は一本の論文で終わりではありません。'
    ],
    cue: '左から右へ、STEP 1〜3 を指しながら。Best Short Paper は誇らしく。右下の目の画像で「AIで拡大するとこう変わる」を見せる。',
    sources: [
      source('EyeDentify · arXiv 2407.11204 v1', 'https://arxiv.org/abs/2407.11204v1'),
      source('PupilSense · arXiv 2407.11204 v2（図の出典）', 'https://arxiv.org/abs/2407.11204'),
      source('PupilSense · ETRA 2025', 'https://doi.org/10.1145/3715669.3723125'),
      source('Webcam-based Pupil Diameter Prediction Benefits from Upscaling', 'https://arxiv.org/abs/2408.10397'),
      source('note · ETRA 2025 BEST SHORT PAPER', 'https://note.com/ko_watanabe_note/n/n53f3306d4e3d')
    ]
  },

  // 7b-app ────────────────────────────────────────
  {
    title: '応用事例 · 瞳孔で「心地よい距離」を測る',
    stop: 'phd',
    minutes: 2,
    html: `
      ${kicker('14', '応用事例 · 瞳孔', '2025')}
      <h2 class="title reveal">瞳孔で「心地よい距離」を測る</h2>
      <div class="grid-2 even prox">
        <div>
          <p class="lead reveal">人とロボットが「近すぎず、遠すぎない」距離は？<br>本人に聞かなくても、<b>瞳孔</b>から推定できるか。</p>
          <figure class="prox-fig reveal">
            <svg viewBox="0 0 640 250" role="img" aria-label="参加者がアイトラッカーを付けて、ヒューマノイドロボットAmecaから0.5mから2.0mの4つの距離に立つ実験の図">
              <defs><marker id="px-ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6c6a64"/></marker></defs>
              <line x1="40" y1="196" x2="600" y2="196" stroke="#e8e0d2" stroke-width="4" stroke-linecap="round"/>
              <!-- robot -->
              <g transform="translate(70 70)">
                <rect x="-22" y="0" width="44" height="46" rx="16" fill="#5d6b78"/>
                <rect x="-14" y="14" width="28" height="12" rx="6" fill="#dcefea"/>
                <circle cx="-6" cy="20" r="3" fill="#2f8a78"/><circle cx="6" cy="20" r="3" fill="#2f8a78"/>
                <rect x="-6" y="46" width="12" height="10" fill="#5d6b78"/>
                <rect x="-28" y="56" width="56" height="66" rx="12" fill="#8a96a2"/>
                <text x="0" y="148" text-anchor="middle" class="px-b">ロボット Ameca</text>
              </g>
              <!-- distance marks -->
              <g class="px-marks">
                <line x1="200" y1="186" x2="200" y2="206"/><text x="200" y="226">0.5 m</text>
                <line x1="320" y1="186" x2="320" y2="206"/><text x="320" y="226">1.0 m</text>
                <line x1="440" y1="186" x2="440" y2="206"/><text x="440" y="226">1.5 m</text>
                <line x1="560" y1="186" x2="560" y2="206"/><text x="560" y="226">2.0 m</text>
              </g>
              <!-- person (walks between marks) -->
              <g class="px-person">
                <circle cx="0" cy="96" r="15" fill="#141413"/>
                <rect x="-16" y="91" width="20" height="8" rx="3" fill="#cc785c"/>
                <path d="M-17 190 L-11 118 Q0 110 11 118 L17 190 Z" fill="#141413"/>
                <text x="0" y="70" text-anchor="middle" class="px-o">アイトラッカー</text>
              </g>
              <text x="380" y="30" text-anchor="middle" class="px-s">4つの距離で、どのくらい心地よいかを回答</text>
              <path d="M200 44 H 560" stroke="#6c6a64" stroke-width="1.6" marker-start="url(#px-ah)" marker-end="url(#px-ah)"/>
            </svg>
          </figure>
          <p class="small reveal">参加者 19名 · モバイル型アイトラッカーで視線・瞳孔を計測</p>
        </div>
        <div>
          <div class="prox-results">
            <article class="reveal hot"><span>わかったこと 1</span><h3>いちばん効いた手がかりは<br><b>「瞳孔の最小径」</b></h3><p>瞳孔が、心地よさのサインになる</p></article>
            <article class="reveal"><span>わかったこと 2</span><h3>シンプルな <b>決定木</b> で <b class="num">F1 0.73</b></h3><p>「なぜそう判断したか」が読めるルールで推定できる</p></article>
            <article class="reveal"><span>わかったこと 3</span><h3>人どうしとロボットでは<b>違う</b></h3><p>人と人の距離（SensPS）では Transformer が最良。ロボット相手の「心地よさ」は別の基準がありそう</p></article>
          </div>
        </div>
      </div>
      ${keyline('Webカメラで瞳孔を測れれば、ロボットが人に合わせて距離を変えられる。')}`,
    notes: [
      '瞳孔の研究の応用事例を一つ。人とロボットが向き合うとき、「近すぎず遠すぎない」心地よい距離はどこか、を瞳孔から推定する研究です（SensHRPS、DFKI のロボティクスの研究室との共同研究）。',
      '参加者19名がアイトラッカーを付けて、ヒューマノイドロボット Ameca から 0.5m〜2.0m の4つの距離に立ち、それぞれの心地よさを回答しました。',
      'いろいろな機械学習・深層学習モデルを比べたところ、シンプルな決定木が F1 0.73 で最も良く、いちばん効いた特徴は「瞳孔の最小径」でした。',
      '面白いのは、人と人の距離を調べた以前の研究（SensPS）では Transformer が最良だったこと。ロボット相手の心地よさは、人どうしとは違う基準で決まっていそうです。',
      '前のスライドの「Webカメラで瞳孔を測る」技術と組み合わせれば、特別な機器なしで、ロボットが人の様子を見ながら距離を調整する、という応用が考えられます。'
    ],
    cue: '図の人型が距離を行き来するのを見せながら説明。2分。',
    sources: [
      source('SensHRPS · arXiv 2512.08518', 'https://arxiv.org/abs/2512.08518'),
      source('SensPS · HCII 2025', 'https://link.springer.com/chapter/10.1007/978-3-031-93718-7_17')
    ]
  },

  // 7c ────────────────────────────────────────────
  {
    title: '博士の研究③ GenAIReading',
    stop: 'phd',
    minutes: 4,
    html: `
      ${kicker('15', '博士の研究 ③', '2025')}
      <h2 class="title reveal">人の思考に合わせて、生成AIで読書体験を高める</h2>
      <div class="grid-2 gr">
        <div>
          <p class="lead reveal"><b>GenAIReading</b> · Augmented Humans 2025<span class="small"> ― 法政大学 × DFKI × 大阪公立大学</span></p>
          <div class="callout reveal"><span class="label">発想</span><p>文字と絵を<b>一緒に</b>見ると、理解も記憶も深まる（二重符号化理論）</p></div>
          <ol class="flow gr-flow">
            <li class="reveal"><span><b>LLM</b> が物語と要約を生成</span></li>
            <li class="reveal"><span><b>画像生成AI</b> が一文ごとに挿絵を生成。前の挿絵の画風を引き継ぐ</span></li>
            <li class="reveal"><span><b>CLIP</b> で、文章に一番合う絵を「要約画像」に選ぶ</span></li>
          </ol>
          <div class="gr-result reveal">
            <p class="label">24名・視線計測つきの読書実験：読後テストの得点</p>
            <div class="bars">
              <div><span>文章の要約</span><i style="--v:1.25"></i><b>+1.25%</b></div>
              <div><span>挿絵</span><i style="--v:4.58"></i><b>+4.58%</b></div>
              <div class="hot"><span>画像の要約</span><i style="--v:7.50"></i><b>+7.50%</b></div>
            </div>
          </div>
        </div>
        <div class="photo-col">
          <div class="gaze-compare reveal">
            <p class="label">好みで変わる視線（ヒートマップ・論文より）</p>
            <div class="gaze-pair">
              <figure class="photo chart"><p class="gaze-tag">文章を好む人</p><div class="frame"><img src="${asset('r-genai-gaze-text.jpg')}" alt="文章を好む読者の視線ヒートマップ：本文に視線が集中" width="657" height="435"></div><figcaption>本文を順に読み進め、画像はあまり見ない</figcaption></figure>
              <figure class="photo chart"><p class="gaze-tag visual">画像を好む人</p><div class="frame"><img src="${asset('r-genai-gaze-image.jpg')}" alt="画像を好む読者の視線ヒートマップ：文章と画像を行き来" width="653" height="435"></div><figcaption>文章と画像を何度も行き来する</figcaption></figure>
            </div>
          </div>
          ${figure('r-genai-fig1.png', '文章と前の画像から次の挿絵を生成する仕組み', '文章と前の挿絵から、画風をそろえて次の挿絵を生成', 1246, 480, 'chart')}
        </div>
      </div>
      ${keyline('同じ本でも、読む人に合わせて変わる。生成AIで、一人ひとりの読書体験を。')}`,
    notes: [
      '3つ目は GenAIReading（Augmented Humans 2025）。法政大学から DFKI に来ていた森田さんとの共同研究で、「人の思考に合わせて、生成AIで読書体験を高める」研究です。',
      '出発点は二重符号化理論：文字だけより、文字と絵を一緒に見る方が理解も記憶も深まる。でも、教科書や物語に一つひとつ絵や要約をつけるのは大変。そこを生成AIに任せます。',
      '仕組みは3段階。LLM（ChatGPT）が物語と要約を作り、画像生成AIが一文ごとに挿絵を描く。このとき前の挿絵を参照して画風をそろえるので、物語として一続きの絵になります。最後に CLIP で、各段落に一番合う絵を「要約画像」として選びます。読者がマウスを文に重ねると、その部分の挿絵が出てくる仕掛けもあります。',
      '24名に、アイトラッカーで視線を測りながら4つの条件（AIなし／挿絵／文章の要約／画像の要約）で読んでもらいました。読後テストの得点は、文章の要約で +1.25%、挿絵で +4.58%、画像の要約で +7.50% 向上。',
      'さらに、「文章派か画像派か」という読み手の好みと得点に相関がありました。右上の視線ヒートマップを見ると、文章を好む人は本文を順に読み進めて画像はあまり見ない一方、画像を好む人は文章と画像を何度も行き来しています。つまり、一人ひとりの思考のくせに合わせて教材を変えると、もっと良くなる可能性がある。',
      '修士の HyperMind（視線で変わる教科書）から、生成AIで「読む人に合わせて変わる」教科書へ。興味がつながっていることも伝える。'
    ],
    cue: '左の3ステップ → 棒グラフ → 右の視線ヒートマップ（文章派と画像派の違い）。最後に HyperMind とのつながりで締める。',
    sources: [
      source('GenAIReading · arXiv 2503.07463（図・数値の出典）', 'https://arxiv.org/abs/2503.07463'),
      source('GenAIReading · DFKI', 'https://www.dfki.de/web/forschung/projekte-publikationen/publikation/15765')
    ]
  },

  // 8 ─────────────────────────────────────────────
  {
    title: 'ポスドク① 医療AI（MISSION KI）',
    stop: 'med',
    minutes: 5,
    html: `
      ${kicker('16', 'ポスドク① · 医療AI', '2024 –')}
      <h2 class="title reveal">医療AIを「信頼できる」ものにする</h2>
      <div class="grid-2 even med">
        <div>
          <div class="callout reveal"><span class="label">MISSION KI</span><p>ドイツの国家AIイニシアティブ。<b>医療AI製品の品質を評価するツール</b>のリード開発を担当</p></div>
          <div class="stack">
            <article class="row-card reveal"><span class="tag-s">公平性</span><div><h3>皮膚がんAIは、誰を見逃すか？</h3><p>生成AIで <b class="num">81,600</b> 枚の合成画像（性別2 × 年齢8 × 肌タイプ6 ＝ 96条件）で検証 · WACV 2026 Workshop</p></div></article>
            <article class="row-card reveal"><span class="tag-s teal">LLM</span><div><h3>頭部CTレポートを自動で構造化</h3><p>日本の多施設データで検証 · Japanese Journal of Radiology 2025</p></div></article>
            <article class="row-card reveal"><span class="tag-s amber">倫理</span><div><h3>医療倫理の判断は、LLMごとに違う？</h3><p>同じ事例に対する推奨のばらつきを監査 · JMIR AI 2026</p></div></article>
          </div>
        </div>
        <div class="skin-gen">
          <div class="prompt-flow reveal">
            <div class="pf-prompt">
              <p class="pf-label">プロンプト（属性を指定）</p>
              <p class="pf-text"><span class="k">性別</span>女性 <span class="k">年齢</span>40代 <span class="k">肌タイプ</span>V <span class="k">疾患</span>メラノーマ<span class="caret"></span></p>
            </div>
            <i class="pf-arrow">→</i>
            <div class="pf-model">画像生成AI<small>拡散モデル</small></div>
            <i class="pf-arrow">→</i>
            <img class="pf-out" src="${asset('r-skin-example.jpg')}" alt="プロンプトから生成された皮膚病変画像の例" width="210" height="210">
          </div>
          <p class="pf-note reveal">属性の組み合わせを変えて <b>96通り × 850枚</b> を生成 ↓（すべてAIが作った画像）</p>
          ${figure('r-skin-synthetic-hl.jpg', '生成AIで作った皮膚病変（メラノーマ）の合成画像。行は年齢、列は肌タイプと性別。上の例の画像を枠で表示', '縦：年齢 10〜80歳 ／ 横：肌タイプ I〜VI × 性別（論文 Figure 3）', 1428, 1034, 'chart skin')}
        </div>
      </div>
      ${keyline('「精度が高い」だけでは足りない。誰にとって、どれだけ信頼できるか。')}`,
    notes: [
      '博士取得後は、テーマが「人を理解する」から「AIを信頼できるものにする（Trustworthy AI）」へ広がりました。',
      'MISSION KIはドイツの国家的なAIイニシアティブで、AIの品質基準づくりを進めています。私は医療AI製品の評価ツールの開発をリードしています。',
      '皮膚病変（メラノーマ）の分類AIの公平性研究：右上のように「性別・年齢・肌タイプ・疾患」をプロンプトで指定すると、拡散モデルがその条件の皮膚画像を生成します（プロンプトの文面は説明用の例）。実データでは偏りがちな属性の組み合わせを、性別2×年齢8×肌タイプ6＝96条件、各850枚・計81,600枚つくって検証。右下の一覧はすべてAIが作った画像で、枠で囲んだのが上の例です。「このAIは誰を見逃しやすいか」を体系的に調べられます。ただし合成データは臨床検証の代わりにはならない点も強調。',
      'ほかにも、LLMで頭部CTの読影レポートを構造化する日本の多施設研究、同じ医療倫理の事例でもLLMごとに推奨が異なることを示した監査研究など。',
      '医療では「平均精度が高い」だけでなく、どの集団で間違えるのか、人がどう監督するのかが重要です。',
      '【要確認】MISSION KIでの具体的な役割・成果物の公開範囲。'
    ],
    cue: '「誰を見逃すか？」と会場に問いかけてから、右の合成画像（年齢 × 肌タイプ・性別）を見せる。全部AIが作った画像であることを強調。',
    sources: [
      source('MISSION KI · Quality standards', 'https://mission-ki.de/en/quality-standards'),
      source('Skin lesion fairness · WACV 2026 Workshop', 'https://openaccess.thecvf.com/content/WACV2026W/P2P/html/Watanabe_Towards_Facilitated_Fairness_Assessment_of_AI-based_Skin_Lesion_Classifiers_Through_WACVW_2026_paper.html'),
      source('Head CT report structuring · Jpn J Radiol 2025', 'https://link.springer.com/article/10.1007/s11604-025-01799-1'),
      source('Medical ethics audit · JMIR AI 2026', 'https://ai.jmir.org/2026/1/e102713')
    ]
  },

  // 9 ─────────────────────────────────────────────
  {
    title: 'ポスドク② サイバーセキュリティ（BKA・NII）',
    stop: 'sec',
    minutes: 5,
    html: `
      ${kicker('17', 'ポスドク② · サイバーセキュリティ', 'BKA · NII')}
      <h2 class="title reveal">ディープフェイクから、人と社会を守る</h2>
      <div class="grid-2 sec">
        <div>
          <p class="lead reveal">偽の顔・声による「なりすまし」は、本人確認やセキュリティの現場で現実の脅威に。</p>
          <div class="two-errors reveal">
            <div><span class="label">間違い ①</span><h3>偽物を見逃す</h3><p>なりすましを許してしまう</p></div>
            <div><span class="label">間違い ②</span><h3>本物を疑う</h3><p>正しい人を不当に排除してしまう</p></div>
          </div>
          <div class="paper-card reveal">
            <p class="paper-title">Fake Faces, Real Bias <span>IJCB 2026 · DFKI × NII（越前 功 先生・山岸 順一 先生）</span></p>
            <div class="stats">
              <div><b>9×2</b><span>世界の地域 × 性別<br>（多民族ベンチマーク）</span></div>
              <div><b>7</b><span>動画の生成手法<br>（Veo 3.1・Sora 2 など）</span></div>
              <div class="detectors"><b>4</b><span>検出器を比較<br>DINOv2・Xception<br>EfficientNetB4・F3Net</span></div>
              <div><b>35,424</b><span>ラベル付き<br>動画フレーム</span></div>
            </div>
          </div>
          <div class="partner compact reveal">
            <div class="bka"><b>BKA</b><span>ドイツ連邦刑事庁<br>関連プロジェクト</span></div>
            <div class="nii"><b>NII</b><span>国立情報学研究所<br>との共同研究</span>
              <div class="collab">
                <figure><img src="${asset('prof-echizen.jpg')}" alt="越前 功 先生" width="225" height="225"><figcaption>越前 功 先生</figcaption></figure>
                <figure><img src="${asset('prof-yamagishi.jpg')}" alt="山岸 順一 先生" width="225" height="225"><figcaption>山岸 順一 先生</figcaption></figure>
              </div>
            </div>
          </div>
        </div>
        <div class="photo-col">
          <div class="findings reveal">
            <p class="label">わかったこと · バイアス</p>
            <div class="finding"><b>1</b><p>2種類の間違いは、<strong>被害を受ける人が違う</strong></p></div>
            <div class="bias-panels">
              <section class="bp teal">
                <p class="bp-head">本物の人が<br><b>「偽物」と疑われやすい</b></p>
                <p class="bp-flow"><span>本物の顔</span><i>→</i><span class="bad">AI：偽物 ✗</span></p>
                <div class="bp-faces"><figure><img src="${asset('r-df-falsealarm-0.jpg')}" alt="東・東南アジアの女性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-falsealarm-1.jpg')}" alt="東・東南アジアの女性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-falsealarm-2.jpg')}" alt="中東・北アフリカの女性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-falsealarm-3.jpg')}" alt="中東・北アフリカの女性のグループの例" width="134" height="134"></figure></div>
                <p class="bp-target">東・東南アジア／中東・北アフリカの<b>女性</b></p>
              </section>
              <section class="bp amber">
                <p class="bp-head">偽動画が<br><b>「本物」と見逃されやすい</b></p>
                <p class="bp-flow"><span>偽の動画</span><i>→</i><span class="bad">AI：本物 ✗</span></p>
                <div class="bp-faces"><figure><img src="${asset('r-df-miss-0.jpg')}" alt="南・東ヨーロッパの男性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-miss-1.jpg')}" alt="南・東ヨーロッパの男性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-miss-2.jpg')}" alt="西・北ヨーロッパの男性のグループの例" width="134" height="134"></figure><figure><img src="${asset('r-df-miss-3.jpg')}" alt="西・北ヨーロッパの男性のグループの例" width="134" height="134"></figure></div>
                <p class="bp-target">南・東／西・北ヨーロッパの<b>男性</b></p>
              </section>
            </div>
            <p class="bias-note">※ 顔はグループの例（論文 Figure 1 の生成サンプル）。個々の判定結果ではありません</p>
            <div class="finding"><b>2</b><p>原因はモデルの構造ではなく<strong>学習データの偏り</strong>。多様なデータで学び直すと、グループ間の差は<strong>半分</strong>に</p></div>
          </div>
        </div>
      </div>
      ${keyline('偽物は見抜く。でも、本物の人を不当に疑わない。')}`,
    notes: [
      'もう一つの柱がサイバーセキュリティ、特にディープフェイク。生成AIで作られた偽の顔や声によるなりすましは、本人確認（eKYC）や捜査の現場で現実の問題になっています。',
      'ドイツ連邦刑事庁（BKA）に関連するプロジェクトにも参画しています（詳細は非公開）。【要確認】公開してよい範囲で一言。',
      '日本の国立情報学研究所（NII）の越前先生・山岸先生との共同研究「Fake Faces, Real Bias」（IJCB 2026）では、9地域×2性別の多民族ベンチマークを作り、7つの生成手法×4つの検出器を評価しました。',
      'バイアスについてわかったことは2つ。①左の2種類の間違いは、被害を受ける人が違う。本物の顔を偽物と疑われやすいのは中東・北アフリカ（MENA）や東・東南アジアの女性、逆に偽物が見逃されやすいのはヨーロッパ系男性の偽動画でした。②原因はモデルの構造ではなく学習データの偏り。多様なデータで学び直すと、グループ間の差は半分になり、最も不利なグループの性能も25〜42ポイント改善しました（ただし古いベンチマーク FF++ では7〜24ポイント下がるトレードオフもある）。',
      '間違いには2種類ある：偽物を見逃す（セキュリティの問題）と、本物の人を偽物と疑う（不当な排除）。平均精度だけでは、誰がどちらの被害を受けるかが見えません。',
      '日本とドイツの研究機関をつなぐ共同研究は、ドイツにいる日本人研究者だからこそできる仕事でもあります。'
    ],
    cue: '「あなたが本人なのに、AIに偽物だと判定されたら？」と問いかける。右の顔一覧は「グループ」を示すもので、写っている個人の判定結果ではないと一言添える。',
    sources: [
      source('Fake Faces, Real Bias · DFKI', 'https://www.dfki.de/en/web/about-us/employee/person/kowa01'),
      source('NII', 'https://www.nii.ac.jp/'),
      source('BKA', 'https://www.bka.de/')
    ]
  },

  // 9b ────────────────────────────────────────────
  {
    title: 'ポスドク③ 他大学との連携研究 · FutureLetter',
    stop: 'sec',
    minutes: 2,
    html: `
      ${kicker('18', 'ポスドク③ · 他大学との連携研究', '2026')}
      <h2 class="title reveal">「未来の自分」と、手紙で対話する</h2>
      <div class="grid-2 fl">
        <div>
          <div class="callout teal reveal"><span class="label">連携研究 · 筑波大学 鈴木先生の研究室 × DFKI</span><p><b>FutureLetter</b>：LLM で、自分の書く文章を「未来の自分との対話」に拡張する</p></div>
          <figure class="fl-fig reveal">
            <svg viewBox="0 0 600 230" role="img" aria-label="いまの自分が未来の自分へ手紙を書き、LLMが未来の自分として返事を書く、という往復の図">
              <defs><marker id="fl-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9583e"/></marker>
                <marker id="fl-ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f8a78"/></marker></defs>
              <g transform="translate(90 70)"><circle cx="0" cy="0" r="24" fill="#141413"/><path d="M-34 86 Q0 34 34 86 Z" fill="#141413"/><text x="0" y="112" text-anchor="middle" class="fl-b">いまの自分</text></g>
              <g transform="translate(510 70)"><circle cx="0" cy="0" r="24" fill="#cc785c"/><path d="M-34 86 Q0 34 34 86 Z" fill="#cc785c"/><text x="0" y="112" text-anchor="middle" class="fl-b">未来の自分</text><text x="0" y="132" text-anchor="middle" class="fl-s">（LLM が演じる）</text></g>
              <path d="M140 64 C 230 20, 370 20, 460 64" fill="none" stroke="#a9583e" stroke-width="3" marker-end="url(#fl-ah)"/>
              <g transform="translate(300 32)"><rect x="-38" y="-18" width="76" height="40" rx="5" fill="#fff" stroke="#a9583e" stroke-width="2"/><path d="M-38 -18 L0 6 L38 -18" fill="none" stroke="#a9583e" stroke-width="2"/></g>
              <text x="300" y="82" text-anchor="middle" class="fl-s">手紙を書く</text>
              <path d="M460 118 C 370 162, 230 162, 140 118" fill="none" stroke="#2f8a78" stroke-width="3" marker-end="url(#fl-ah2)"/>
              <g transform="translate(300 152)"><rect x="-38" y="-18" width="76" height="40" rx="5" fill="#dcefea" stroke="#2f8a78" stroke-width="2"/><path d="M-38 -18 L0 6 L38 -18" fill="none" stroke="#2f8a78" stroke-width="2"/></g>
              <text x="300" y="205" text-anchor="middle" class="fl-s">返事が届く → 自分の考えを振り返る</text>
            </svg>
          </figure>
        </div>
        <div class="fl-side">
          <article class="reveal"><span>発表</span><h3>Augmented Humans 2026<br><small>フルペーパー · 沖縄</small></h3></article>
          <article class="reveal"><span>著者</span><h3>露口・千島・渡邉・鈴木</h3><p>筑波大学の学生が主著。DFKI から共同研究として参加</p></article>
          <article class="reveal"><span>ポイント</span><h3>AI で「書くこと」を拡張</h3><p>答えを出す AI ではなく、人が自分と向き合うのを助ける AI</p></article>
        </div>
      </div>
      ${keyline('ドイツにいても、日本の大学と一緒に研究できる。')}`,
    notes: [
      'ポスドクでは、他大学との連携研究も進めています。その一つが、筑波大学の鈴木先生の研究室との FutureLetter（Augmented Humans 2026 フルペーパー、沖縄）です。',
      'テーマは「未来の自分と手紙で対話する」。いまの自分が未来の自分に手紙を書き、LLM が未来の自分として返事を書く。そのやりとりを通じて、自分の考えや目標を振り返ることを支援します。',
      '答えを出す AI ではなく、人が自分自身と向き合うのを助ける AI、という点が、今日の「人を理解する AI」の流れとつながっています。',
      '【要確認】実験の規模や主な結果（どんな効果があったか）、ご自身の担当部分を一言。スライドには論文タイトルから分かる範囲のコンセプトしか書いていません。著者の漢字表記（露口・千島）も確認を。',
      'ドイツにいても、日本の大学と一緒に研究できる。海外に出ることは、日本との縁を切ることではありません。'
    ],
    cue: '図の「手紙 → 返事」の往復を指して説明。2分。',
    sources: [
      source('FutureLetter · Augmented Humans 2026', 'https://scholar.google.com/citations?view_op=view_citation&hl=ja&user=AluAUmEAAAAJ&citation_for_view=AluAUmEAAAAJ:HoB7MX3m0LUC')
    ]
  },

  // 10 ────────────────────────────────────────────
  {
    title: '違う歩み · デュッセルドルフで起業',
    stop: 'startup',
    minutes: 3,
    html: `
      ${kicker('19', '違う歩み', '2024 –')}
      <h2 class="title reveal">研究の外で、デュッセルドルフで起業</h2>
      <div class="grid-2 even startup">
        <div>
          <div class="callout teal reveal"><span class="label">LOGOT UG · CTO · 2024年5月〜</span><p>デュッセルドルフで起業。ヨーロッパ市場に挑戦する企業の<b>Web制作・マーケティング・ブランディング</b>を支援</p></div>
          <ul class="dots">
            <li class="reveal"><b>街</b><span>デュッセルドルフは、ドイツ最大級の日本人コミュニティがある街</span></li>
            <li class="reveal"><b>会社</b><span>UG は資本金1ユーロから作れる、小さく始められる会社形態</span></li>
            <li class="reveal"><b>複業</b><span>日本企業の技術顧問・エンジニアとしても並走</span></li>
          </ul>
          <div class="clients reveal"><p class="label">主な取引先（制作実績より）</p><div class="client-row logos"><figure><img src="${asset('logo-sato.png')}" alt="佐藤製薬（sato）のロゴ"><figcaption>佐藤製薬 · バナー・動画</figcaption></figure><figure><img src="${asset('logo-beika.png')}" alt="Beika Mochi のロゴ"><figcaption>Beika Mochi · バナー</figcaption></figure></div></div>
          <div class="roles reveal"><span class="r1">研究者</span><span class="r2">エンジニア</span><span class="r3">起業家</span><em>人を理解するテクノロジーを、いろいろな形で社会へ</em></div>
        </div>
        <div class="site-demo reveal">
          <div class="browser">
            <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><a class="url" href="https://logot.de/" target="_blank" rel="noopener noreferrer">logot.de</a></div>
            <div class="site-shot"><img src="${asset('logot-site.jpg')}" alt="LOGOTのホームページ（トップ、制作実績、事業内容、選ばれる理由、会社紹介）" width="960" height="4507"></div>
          </div>
          <p class="site-cap">LOGOT のホームページ · <a href="https://logot.de/" target="_blank" rel="noopener noreferrer">logot.de</a></p>
        </div>
      </div>
      ${keyline('道は一本じゃない。寄り道が、道を広げる。')}`,
    notes: [
      '研究とは少し違う歩みとして、2024年にデュッセルドルフで LOGOT を起業し、CTO をしています。',
      'LOGOT は、ヨーロッパ市場に挑戦する企業のために、Webサイト制作・マーケティング・ブランディングを支援する会社です。右がそのホームページ（logot.de）。日本企業の製品のバナーや動画、ECサイトなどを手がけています。主な取引先は佐藤製薬・Beika Mochi など（制作実績より）。',
      'デュッセルドルフはドイツでも日本人・日系企業が特に多い街で、日本とヨーロッパをつなぐビジネスには良い場所です。',
      'ドイツのUG（有限責任事業会社）は資本金1ユーロから設立でき、小さく始めるのに向いています。',
      'ほかにも、日本企業の技術顧問やエンジニアの業務委託など、複業も続けています。研究者・エンジニア・起業家、いろいろな形で技術を社会に届けています。',
      '【要確認】起業のきっかけ・共同創業者・CTO としての役割を、話せる範囲で。',
      '下のフッターでも、ここだけ道が「寄り道」に分岐しています。キャリアにも本線と寄り道があっていい。'
    ],
    cue: 'フッターの分岐した道を指して「寄り道」を見せる。',
    sources: [source('個人サイト · Experience', 'https://ko-watanabe.github.io/')]
  },

  // 11 ────────────────────────────────────────────
  {
    title: '大変だったこと · ビザや子育て',
    stop: 'life',
    minutes: 4,
    html: `
      ${kicker('21', '大変だったこと')}
      <h2 class="title reveal">ビザ、子育て、そして生活</h2>
      <div class="life-grid">
        <article class="life-card reveal">
          <p class="label">ビザ・手続き</p>
          <ul>
            <li>コロナ禍の2021年3月に入国</li>
            <li>住民登録 → 外国人局で滞在許可</li>
            <li>ルールは変わる。予約も書類も粘り強く</li>
            <li><b>2025年、永住権を取得</b></li>
          </ul>
        </article>
        <article class="life-card reveal">
          <p class="label">子育て</p>
          <ul>
            <li><b>2025年、第一子が誕生</b></li>
            <li>病院・制度・言葉、すべて手探り</li>
            <li>出張や学会と、育児の両立</li>
            <li>家族の支えがあってこそ</li>
          </ul>
        </article>
        <article class="life-card reveal">
          <p class="label">お金・言葉</p>
          <ul>
            <li>1ユーロ ≈ 184円（2025年末）</li>
            <li>物価と為替の影響は大きい</li>
            <li>研究は英語、生活はドイツ語</li>
            <li>遠く離れた日本の家族</li>
          </ul>
        </article>
        <div class="life-photos">
          ${figure('family.jpg', '息子の誕生', 'ドイツで家族が増えた', 1080, 1080, 'square')}
          ${figure('euro-yen.jpg', '1ユーロ184円の為替画面', '為替はなかなか手強い', 686, 322, 'chart')}
        </div>
      </div>
      ${keyline('研究の自由と、生活の不確実性はセット。家族と一緒に設計する。')}`,
    notes: [
      '海外キャリアの話は研究ばかりになりがちですが、実際には生活の手続きが大きな比重を占めます。',
      'ビザ：コロナ禍の2021年3月に入国し、住民登録→外国人局で滞在許可という流れ。ルールが日々変わる中での手続きでした。2025年には永住権を取得し、長期的な見通しが立ちました。',
      '子育て：2025年に第一子が誕生。【要確認】出産・保育・育休などで大変だったこと、よかったことの具体的なエピソードを。',
      'お金：2025年末には1ユーロが約184円。ユーロで給与をもらっている分には良いですが、日本との行き来や仕送りなどには影響があります。',
      '言葉：研究室は英語中心でも、病院・役所・保育などの生活はドイツ語が必要になる場面が多いです。',
      '「キラキラした海外生活」だけではない、でもそれでもここで研究を続けたい理由がある、ということを正直に伝える。'
    ],
    cue: 'しんみりしすぎず、ユーモアを交えて。最後に「それでも続ける理由」を一言。',
    sources: [source('note · 2025年振り返り', 'https://note.com/ko_watanabe_note/n/na248a96494e1')]
  },

  // 12 ────────────────────────────────────────────
  {
    title: 'これから · PIに向けて',
    stop: 'pi',
    minutes: 3,
    html: `
      ${kicker('22', 'これから')}
      <h2 class="title reveal">PI（研究室の主宰者）を目指して</h2>
      <p class="lead reveal pi-lead">PI ＝ 研究テーマ・研究費・チームに責任を持つ、研究のリーダー</p>
      <div class="pi-grid">
        <div class="pillars compact">
          <article class="reveal"><span>01</span><h3>テーマ</h3><p>人とAIが相互に、<br>信頼できる社会へ</p></article>
          <article class="reveal"><span>02</span><h3>チーム</h3><p>世界中の学生・研究者を指導。<br>日本からの博士進学者も</p></article>
          <article class="reveal"><span>03</span><h3>研究費</h3><p>競争的資金・<br>産学の共同研究の獲得</p></article>
          <article class="reveal"><span>04</span><h3>橋渡し</h3><p>NAIST 客員助教（2026〜）<br>日独の共同研究</p></article>
        </div>
        <article class="zozo-card reveal">
          <p class="label">企業との共同研究 · 2026.10 〜</p>
          <div class="zozo-img"><img src="${asset('zozonext.jpg')}" alt="ZOZO NEXTとDFKIの共同研究開始の告知画像" width="1024" height="576"></div>
          <h3>ZOZO NEXT × DFKI</h3>
          <p>LLM と AIエージェントで、文献調査から論文執筆まで<b>研究開発の各工程を自動化</b>する</p>
        </article>
      </div>
      <ol class="next-steps">
        <li class="reveal"><b>2024</b>博士（Dr.-Ing.）取得</li>
        <li class="reveal"><b>2024</b>DFKI シニア研究員</li>
        <li class="reveal"><b>2026</b>NAIST 客員助教・ZOZO NEXT 共同研究</li>
        <li class="reveal next"><b>NEXT</b>PI として研究室を主宰</li>
      </ol>
      ${keyline('日本とヨーロッパをつなぐ研究拠点をつくる。')}`,
    notes: [
      'これからの目標は、PI（Principal Investigator）として自分の研究室を持つこと。テーマ・研究費・チームのすべてに責任を持つ立場です。',
      'すでに、日本（大阪公立大学・法政大学など）からDFKIの博士課程に進学する学生や、Aspire・BOOST・トビタテなどの制度で渡航してくる研究者が増えています。',
      '2026年からはNAISTの客員助教として、日本側の研究・教育にも関わっています。',
      '企業との共同研究も始まっています。2026年10月から、ZOZO NEXT の研究開発組織「ZOZO研究所」と DFKI で、LLM や AIエージェントを使って文献調査から論文執筆までの研究開発の各工程を自動化する共同研究を進めています。PI には、こうした産学連携のプロジェクトを自分で立ち上げ、回していく力も求められます。',
      '【要確認】PIを目指すうえでの具体的な計画（ポジション、時期、場所：ドイツ／日本）を、話せる範囲で。',
      '未来大の皆さんとも、いつか一緒に研究できたら嬉しいです。'
    ],
    cue: '時間が押していたらこのスライドは2分で切り上げてまとめへ。',
    sources: [source('個人サイト', 'https://ko-watanabe.github.io/'), source('WWD JAPAN · ZOZO NEXT × DFKI 共同研究', 'https://www.wwdjapan.com/?p=2537628')]
  },

  // 12a ───────────────────────────────────────────
  {
    title: '国際会議に参加することはおすすめ',
    stop: 'pi',
    minutes: 2,
    html: `
      ${kicker('20', 'これから')}
      <h2 class="title reveal">国際会議に参加することはおすすめ</h2>
      <p class="lead reveal conf-lead">発表するだけじゃない。<b>世界中に友達ができる</b>、<b>行ったことのない国を訪れる</b> ― それが本当に楽しい。</p>
      <div class="conf-grid">
          <figure class="conf-tile reveal"><img src="${asset('conf-00.jpg')}" alt="AHs 2025 · アブダビ 🇦🇪" style="object-position:50% 40%"><figcaption><b>AHs 2025</b><span>アブダビ 🇦🇪</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-10.jpg')}" alt="ICAART 2025 · ポルト 🇵🇹" style="object-position:50% 30%"><figcaption><b>ICAART 2025</b><span>ポルト 🇵🇹</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-09.jpg')}" alt="UbiComp 2023 · カンクン 🇲🇽" style="object-position:50% 45%"><figcaption><b>UbiComp 2023</b><span>カンクン 🇲🇽</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-11.jpg')}" alt="海外での研究交流 · インド 🇮🇳" style="object-position:50% 40%"><figcaption><b>海外での研究交流</b><span>インド 🇮🇳</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-04.jpg')}" alt="CHI 2025 · 横浜 🇯🇵" style="object-position:50% 35%"><figcaption><b>CHI 2025</b><span>横浜 🇯🇵</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-03.jpg')}" alt="CHI 2025 · 世界の研究者と" style="object-position:50% 35%"><figcaption><b>CHI 2025</b><span>世界の研究者と</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-07.jpg')}" alt="CHI 2025 · 日本の仲間と" style="object-position:50% 35%"><figcaption><b>CHI 2025</b><span>日本の仲間と</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-08.jpg')}" alt="ETRA 2025 · 東京 🇯🇵" style="object-position:50% 30%"><figcaption><b>ETRA 2025</b><span>東京 🇯🇵</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-02.jpg')}" alt="AHs 2025 · 各国の研究者と" style="object-position:50% 40%"><figcaption><b>AHs 2025</b><span>各国の研究者と</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-01.jpg')}" alt="NII 湘南会議 · 日本 🇯🇵" style="object-position:50% 70%"><figcaption><b>NII 湘南会議</b><span>日本 🇯🇵</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-06.jpg')}" alt="CHI 2025 · 「超界」" style="object-position:50% 40%"><figcaption><b>CHI 2025</b><span>「超界」</span></figcaption></figure>
          <figure class="conf-tile reveal"><img src="${asset('conf-05.jpg')}" alt="CHI 2025 · 会場で再会" style="object-position:50% 30%"><figcaption><b>CHI 2025</b><span>会場で再会</span></figcaption></figure>
      </div>
      ${keyline('論文は、世界中に友達をつくるパスポート。')}`,
    notes: [
      '国際会議への参加は、ぜひおすすめしたいです。',
      '研究発表はもちろんですが、一番の財産は世界中に友達ができること。学会で出会った人と共同研究が始まったり、別の学会で再会したり、旅先で案内しあったり。',
      'そして、行ったことのない国を訪れられること。アブダビ、ポルト、カンクン、インド……研究がなければ行かなかった場所ばかりです。CHI 2025 や ETRA 2025 のように日本で開かれる国際会議もあるので、まずは国内開催の会議から参加してみるのも良いです。',
      '学生のうちから、学生ボランティアや参加費の補助を使って国際会議に行く道もあります。【要確認】インドの写真の会議名・場所、NII 湘南会議の写真か。'
    ],
    cue: '写真を見ながら、思い出を1〜2個だけ。2分。',
    sources: []
  },

  // 12b ───────────────────────────────────────────
  {
    title: 'DFKIに日本人も増えています',
    stop: 'pi',
    minutes: 2,
    html: `
      ${kicker('23', 'これから')}
      <h2 class="title reveal">DFKIに日本人も増えています</h2>
      <div class="jp-grid">
        <div>
          <p class="label reveal">日本からの渡航・進学の内訳（こんな道があります）</p>
          <div class="routes">
            <article class="reveal"><span class="tag-s">博士正規</span><div><h3>博士課程に正規進学 · 3名</h3><p>大阪公立大学・法政大学から。研究員として雇用されながら博士へ</p></div></article>
            <article class="reveal"><span class="tag-s teal">ASPIRE</span><div><h3>ASPIRE による研究滞在</h3><p>九州大学・大阪公立大学から、情報学・医学の研究者が訪問</p></div></article>
            <article class="reveal"><span class="tag-s amber">BOOST</span><div><h3>BOOST による渡航</h3><p>博士学生の支援プログラムを使った短期・中期のドイツ滞在</p></div></article>
            <article class="reveal"><span class="tag-s dark">トビタテ</span><div><h3>トビタテ！留学JAPAN</h3><p>学部生・修士生でも使える留学支援。私もこれで最初にドイツへ</p></div></article>
          </div>
        </div>
        <div class="jp-photos">
          ${figure('jp-dfki-sign.jpg', 'DFKIカイザースラウテルンの看板の前で、日本から来た学生たちと', 'DFKI の前で、日本から来た学生たちと', 1100, 1467, 'sign')}
          ${figure('jp-towerbeer.jpg', 'タワービールを囲んで日本からの学生・研究者と', '日本からの学生・研究者と', 1100, 825)}
          ${figure('jp-pub.jpg', 'DFKIの仲間とパブで', '国籍を越えた DFKI の仲間と', 1100, 825)}
        </div>
      </div>
      <div class="consult reveal">
        <div><p class="consult-q">海外で研究してみたい。とくに、ドイツで。</p><p class="consult-a">そう思ったら、<b>いつでも相談に乗ります</b>。学部生も大歓迎です。</p></div>
        <div class="consult-links"><span>✉ ko.watanabe@dfki.de</span><span>𝕏 @ko_watanabe_jp</span></div>
      </div>`,
    notes: [
      'いま DFKI には日本からの学生・研究者がどんどん増えています。いくつかの道があるので紹介します。',
      '博士正規：大阪公立大学・法政大学から3名が博士課程に進学中。ドイツの研究所らしく、研究員として雇用されながら博士を取る形です。',
      'ASPIRE：九州大学・大阪公立大学から、情報学や医学の研究者が研究滞在に来ています。',
      'BOOST：博士学生向けの支援プログラムを使って、短期・中期でドイツに来る学生もいます。',
      'トビタテ！留学JAPAN：学部生・修士生でも使える留学支援で、私自身もこれで最初にドイツへ来ました。',
      '写真は DFKI の前で日本から来た学生たちと、タワービールの会、そして国籍を越えた DFKI の仲間たち。',
      '海外で研究してみたい、とくにドイツで、と思ったら、いつでも相談に乗ります。メールでも X でも気軽にどうぞ。学部生も大歓迎です。',
      '【要確認】各制度の名称・人数が最新か、金額など具体的な予算を話すかどうか。'
    ],
    cue: '最後の「いつでも相談に乗ります」は会場を見てはっきり言う。',
    sources: [
      source('トビタテ！留学JAPAN', 'https://tobitate-mext.jasso.go.jp/'),
      source('筑波大 キャリアトーク「現在のDFKI」', '/slides/2026.11.26_career_talk_tsukuba/index.html#11')
    ]
  },

  // 13 ────────────────────────────────────────────
  {
    title: 'まとめ',
    stop: 'goal',
    minutes: 3,
    className: 'closing',
    html: `
      ${kicker('24', 'まとめ')}
      <h2 class="title reveal">興味を起点に、世界を広げよう</h2>
      <div class="closing-grid">
        <div class="messages">
          <article class="reveal"><b>01</b><div><h3>興味を起点に</h3><p>視線 → 学び → 医療 → セキュリティ。興味はつながっていく</p></div></article>
          <article class="reveal"><b>02</b><div><h3>ご縁を大切に</h3><p>2018年の出会いが、2021年の扉を開いた</p></div></article>
          <article class="reveal"><b>03</b><div><h3>寄り道も道になる</h3><p>3カ国の学校、企業、起業、海外。どの経験もムダにならない</p></div></article>
          <p class="closing-line reveal">大学院・留学は、自分の世界を広げる選択肢のひとつです。</p>
        </div>
        <div class="thanks-card reveal">
          <p class="thanks">ありがとう<br>ございました</p>
          <p class="qa">質疑応答・キャリア相談、<br>お気軽にどうぞ</p>
          <img class="qr" src="${asset('qr-slides.svg')}" alt="このスライドのQRコード" width="180" height="180">
          <p class="qr-cap">スライドはこちら</p>
        </div>
      </div>`,
    notes: [
      '3つのメッセージで締めます。新しい情報は足さない。',
      '01 興味を起点に：視線や身体の研究から、学び、医療、セキュリティへ。最初から計画したわけではなく、興味と出会いに従ったらつながっていった。',
      '02 ご縁を大切に：2018年のインターンの出会いが、2021年の博士につながった。',
      '03 寄り道も道になる：3カ国の学校、企業、起業。どれも今の自分をつくっている。',
      '進路がまだ決まっていない人も、大学院・留学を「自分の世界を広げる選択肢のひとつ」として頭の片隅に置いてもらえたら嬉しい。',
      'Q&Aへ：大学院の選び方、留学の始め方、英語、ドイツの博士の給与感、家族帯同など、何でも歓迎。メールやXでも気軽に連絡を。'
    ],
    cue: 'QRコードを見せてから質疑応答へ。',
    sources: [
      source('個人サイト', 'https://ko-watanabe.github.io/'),
      source('note', 'https://note.com/ko_watanabe_note'),
      source('X @ko_watanabe_jp', 'https://x.com/ko_watanabe_jp'),
      source('メール', 'mailto:ko.watanabe@dfki.de')
    ]
  }
];
