// ===== 空詩航空 (Sorauta Airways) — 中央データファイル =====

export const siteInfo = {
  name: '空詩航空',
  nameRomanized: 'Sorauta Airways',
  tagline: '空から、日本の旅をやさしくつなぐ。',
  description:
    '空詩航空は、日本各地の地方都市、島、山あいの空港をつなぐ架空の地域航空ブランドです。移動そのものを旅のはじまりとして楽しむ体験を提案します。',
  companyName: '空詩航空株式会社',
  address: '東京都大田区羽田空港3-4-2 空詩オフィス 6F',
  email: 'hello@sorauta-air.jp',
  businessHours: '平日 10:00〜18:00',
  instagram: 'https://instagram.com/sorauta.air',
  siteUrl: 'https://sorauta-air.jp',
  foundedYear: 2024,
};

// ===== サイト画像 =====
export const siteImages = {
  heroSky: '/images/hero-sky.jpg',
  aboutBrand: '/images/about-brand.jpg',
  cabinInterior: '/images/cabin-interior.jpg',
  cabinDrinks: '/images/cabin-drinks.jpg',
  windowView: '/images/window-view.jpg',
  regionalAirport: '/images/regional-airport.jpg',
};

export const aviationDisclaimer =
  '掲載している路線、時刻、空港情報、サービス内容は架空または編集上の情報を含みます。実際の航空券予約、運航状況、料金確認は各航空会社・空港・公式サービスをご確認ください。';

export const fictionDisclaimer =
  'このウェブサイトは架空の航空会社コンセプトであり、実際の航空券予約、運航、決済サービスは提供しておりません。';

export const navLinks = [
  { label: '私たちについて', href: '/about' },
  { label: '路線', href: '/routes' },
  { label: '機内体験', href: '/cabin' },
  { label: '旅のガイド', href: '/guide' },
  { label: 'お問い合わせ', href: '/contact' },
];

export const navCta = { label: '路線を確認', href: '/routes' };

export const footerLinks = {
  company: [
    { label: '私たちについて', href: '/about' },
    { label: 'お問い合わせ', href: '/contact' },
  ],
  service: [
    { label: '路線', href: '/routes' },
    { label: '機内体験', href: '/cabin' },
    { label: '旅のガイド', href: '/guide' },
  ],
  legal: [
    { label: 'プライバシーポリシー', href: '/privacy' },
    { label: '利用規約', href: '/terms' },
  ],
};

// ===== 路線データ =====
export interface RouteData {
  id: string;
  origin: string;
  destination: string;
  region: string;
  flightMood: string;
  duration: string;
  season: string;
  highlight: string;
  airportNote: string;
  travelTip: string;
  status: string;
  gate: string;
  flightCode: string;
  departureTime: string;
  image: string;
}

export const routes: RouteData[] = [
  {
    id: 'tokyo-hakodate',
    image: '/images/route-hakodate.jpg',
    origin: '東京',
    destination: '函館',
    region: '北海道',
    flightMood: '夜景と潮風、港町への空旅',
    duration: '約1時間20分',
    season: '春〜秋（特に初夏と紅葉期）',
    highlight: '函館山の夜景、五稜郭、朝市の海鮮丼',
    airportNote: '函館空港は市内から車で約20分。バスも充実しています。',
    travelTip: '早朝便で到着すれば朝市の活気をそのまま楽しめます。',
    status: '搭乗中',
    gate: 'A2',
    flightCode: 'SA-101',
    departureTime: '08:30',
  },
  {
    id: 'osaka-kagoshima',
    image: '/images/route-kagoshima.jpg',
    origin: '大阪',
    destination: '鹿児島',
    region: '九州',
    flightMood: '火山と温泉、南国の香り',
    duration: '約1時間15分',
    season: '通年（冬の温泉旅も人気）',
    highlight: '桜島の絶景、天文館通り、黒豚しゃぶしゃぶ',
    airportNote: '鹿児島空港は霧島温泉郷への拠点にもなります。',
    travelTip: '空港の足湯でフライトの疲れを癒すのがおすすめ。',
    status: '定刻',
    gate: 'B4',
    flightCode: 'SA-205',
    departureTime: '10:15',
  },
  {
    id: 'fukuoka-miyazaki',
    image: '/images/route-miyazaki.jpg',
    origin: '福岡',
    destination: '宮崎',
    region: '九州',
    flightMood: '青い海と神話の地へ',
    duration: '約50分',
    season: '春〜夏（サーフィンや海沿いドライブに最適）',
    highlight: '高千穂峡、青島神社、チキン南蛮',
    airportNote: '宮崎ブーゲンビリア空港は市街地からのアクセスが良好です。',
    travelTip: 'レンタカーを空港で借りれば日南海岸のドライブが気軽に。',
    status: '定刻',
    gate: 'C1',
    flightCode: 'SA-312',
    departureTime: '12:40',
  },
  {
    id: 'nagoya-matsuyama',
    image: '/images/route-matsuyama.jpg',
    origin: '名古屋',
    destination: '松山',
    region: '四国',
    flightMood: '文学と温泉、穏やかな瀬戸内',
    duration: '約1時間5分',
    season: '春と秋（道後温泉と紅葉の組み合わせ）',
    highlight: '道後温泉、松山城、坊っちゃん列車',
    airportNote: '松山空港からリムジンバスで道後温泉まで約40分。',
    travelTip: '松山市内は路面電車が便利。1日乗車券を活用しましょう。',
    status: '準備中',
    gate: 'A5',
    flightCode: 'SA-408',
    departureTime: '14:00',
  },
  {
    id: 'sapporo-kushiro',
    image: '/images/route-kushiro.jpg',
    origin: '札幌',
    destination: '釧路',
    region: '北海道',
    flightMood: '湿原と霧、自然の静寂に包まれて',
    duration: '約45分',
    season: '夏（湿原の緑が最も美しい時期）',
    highlight: '釧路湿原、タンチョウ、炉端焼き',
    airportNote: 'たんちょう釧路空港から湿原展望台までバスで約30分。',
    travelTip: '朝靄の釧路湿原は幻想的。早朝のカヌー体験もおすすめ。',
    status: '定刻',
    gate: 'B2',
    flightCode: 'SA-515',
    departureTime: '07:45',
  },
  {
    id: 'naha-ishigaki',
    image: '/images/route-ishigaki.jpg',
    origin: '那覇',
    destination: '石垣',
    region: '沖縄・離島',
    flightMood: '珊瑚の海、島時間への入口',
    duration: '約1時間',
    season: '通年（3〜10月は海遊びに最適）',
    highlight: '川平湾、石垣島鍾乳洞、八重山そば',
    airportNote: '南ぬ島石垣空港は2013年開港の新しい空港です。',
    travelTip: '石垣島を拠点に竹富島や西表島への離島めぐりも。',
    status: '搭乗中',
    gate: 'D3',
    flightCode: 'SA-620',
    departureTime: '09:00',
  },
];

// ===== 機内体験データ =====
export interface CabinService {
  id: string;
  name: string;
  description: string;
  comfortNote: string;
  accessibilityNote: string;
  safetyNote: string;
  icon: string;
}

export const cabinServices: CabinService[] = [
  {
    id: 'seating',
    name: '座席の過ごし方',
    description:
      '窓際は日本の地形を上空から楽しめる特等席。通路側はリラックスした姿勢で移動できます。短い飛行時間でも、ゆったりとした座席間隔で快適にお過ごしいただけます。',
    comfortNote:
      'レッグレストとヘッドレストを調整して、お好みの姿勢でお寛ぎください。',
    accessibilityNote:
      '車椅子対応の優先座席をご用意しています。事前のご連絡で搭乗サポートも承ります。',
    safetyNote:
      'シートベルトは着座中常にご着用ください。離着陸時は座席を元の位置にお戻しください。',
    icon: '💺',
  },
  {
    id: 'drinks',
    name: '機内ドリンク',
    description:
      '地方の名産をテーマにしたオリジナルドリンクをご提供。北海道ミルクティー、静岡煎茶、鹿児島知覧茶など、路線ごとに異なるメニューが空の旅を彩ります。',
    comfortNote:
      '季節のフルーツジュースやあたたかいお茶もお選びいただけます。',
    accessibilityNote:
      'ストロー付きカップやこぼれにくい蓋のご用意もございます。お声がけください。',
    safetyNote:
      '揺れが予想される場合、ドリンクサービスを一時中断する場合があります。',
    icon: '☕',
  },
  {
    id: 'baggage',
    name: '手荷物の考え方',
    description:
      '地域航空では小型機材を使用するため、手荷物のサイズにご注意ください。キャリーケースは機内持込可能サイズをご確認いただき、大きな荷物は事前にお預けください。',
    comfortNote:
      '身の回りの品は座席下に収納でき、取り出しもスムーズです。',
    accessibilityNote:
      '重い手荷物の収納はお気軽にクルーにお申しつけください。',
    safetyNote:
      '荷物はしっかり固定してください。通路に荷物を置かないようお願いいたします。',
    icon: '🧳',
  },
  {
    id: 'quiet',
    name: '静かな機内時間',
    description:
      '空詩航空は「静かな空の旅」をコンセプトに、機内放送を必要最小限に抑えています。読書や考え事、ただ窓の外を眺める——そんな穏やかな時間を大切にしています。',
    comfortNote:
      '耳栓やアイマスクの無料貸出サービスもございます。',
    accessibilityNote:
      '聴覚に配慮し、重要なアナウンスは座席モニターのテキスト表示でもご確認いただけます。',
    safetyNote:
      '安全に関するアナウンスは必ずお聞きください。テキスト表示と併用しています。',
    icon: '🤫',
  },
  {
    id: 'scenery',
    name: '窓から見える日本の風景',
    description:
      '上空からの眺めは路線ごとに異なる物語を語ります。富士山、瀬戸内海の島々、北海道の大地、沖縄の珊瑚礁——短いフライトでも窓の外には忘れられない景色が広がります。',
    comfortNote:
      '窓側の座席は事前にリクエストいただけます。路線別の眺望ガイドもご用意しています。',
    accessibilityNote:
      '視覚に制限のある方には、クルーが風景の説明をお伝えするサービスもございます。',
    safetyNote:
      '離着陸時はシェードを開けていただくようお願いしております。',
    icon: '🏔️',
  },
  {
    id: 'regional-airport',
    name: '小さな地域空港への旅',
    description:
      '大きな空港にはない温かさが地域空港にはあります。手作りの案内板、地元のお土産、顔なじみのスタッフ。着陸した瞬間から旅が始まる、そんな空港との出会いを。',
    comfortNote:
      '地方空港ならではのコンパクトな動線で、降機からお出口までがスムーズです。',
    accessibilityNote:
      '小規模空港でもバリアフリー対応を順次拡充しています。事前にお問い合わせください。',
    safetyNote:
      '小型機材使用時はタラップ利用となる場合があります。足元にご注意ください。',
    icon: '🛫',
  },
];

// ===== 旅のガイドデータ =====
export interface TravelGuide {
  id: string;
  title: string;
  checklist: string[];
  beginnerTip: string;
  cautionNote: string;
  ctaPrompt: string;
}

export const travelGuides: TravelGuide[] = [
  {
    id: 'pre-boarding',
    title: '搭乗前の準備',
    checklist: [
      '搭乗券（QRコードまたは印刷）をご確認ください',
      '出発時刻の60分前までに空港にお越しください',
      '身分証明書（運転免許証やパスポート）をお持ちください',
      '搭乗ゲートの番号を出発案内板でご確認ください',
      '手荷物検査をスムーズに通過できるよう準備しましょう',
    ],
    beginnerTip:
      '初めての方は空港に90分前に到着すると、余裕を持って搭乗準備ができます。',
    cautionNote:
      '出発ゲートは変更される場合があります。搭乗直前にも案内板をご確認ください。',
    ctaPrompt: '搭乗について不明な点があればお気軽にお問い合わせください。',
  },
  {
    id: 'baggage',
    title: '手荷物の整理',
    checklist: [
      '機内持込手荷物のサイズ・重量制限をご確認ください',
      '液体物は100ml以下の容器に入れ、透明袋にまとめてください',
      '貴重品や薬は機内持込手荷物に入れてください',
      '預入荷物にはお名前タグをお付けください',
      '刃物類やスプレーは預入荷物に入れるか、事前にご確認ください',
    ],
    beginnerTip:
      '小型機の場合、機内持込サイズがやや小さめの場合があります。事前にサイズを確認しましょう。',
    cautionNote:
      'バッテリーやモバイル充電器は預入荷物に入れられません。機内持込でお持ちください。',
    ctaPrompt: '手荷物の詳細についてはお問い合わせページからご連絡ください。',
  },
  {
    id: 'airport-time',
    title: '空港での過ごし方',
    checklist: [
      '搭乗ゲート付近のラウンジや休憩スペースをご活用ください',
      '地方空港の売店でご当地グルメをお楽しみください',
      '展望デッキがある空港では離着陸する飛行機の眺めも楽しめます',
      'Wi-Fiスポットを活用して旅先の情報を調べておきましょう',
      '搭乗案内放送を聞き逃さないようにしましょう',
    ],
    beginnerTip:
      '地方空港は規模が小さい分、迷うことが少なく初心者にも優しい環境です。',
    cautionNote:
      '小規模空港では飲食店や売店の営業時間が限られている場合があります。',
    ctaPrompt: '空港の設備についてはお問い合わせページからご質問いただけます。',
  },
  {
    id: 'weather',
    title: '天候による変更への備え',
    checklist: [
      '出発前に天気予報を確認し、遅延の可能性を把握しましょう',
      '振替便や代替交通手段の情報を事前に調べておきましょう',
      '宿泊先のキャンセルポリシーも併せて確認しておくと安心です',
      '連絡先（航空会社・空港）をスマートフォンに保存しましょう',
      '余裕のあるスケジュールを組むことで、欠航時のストレスを減らせます',
    ],
    beginnerTip:
      '冬場の北海道や離島路線では天候による欠航が発生しやすいため、柔軟な旅程がおすすめです。',
    cautionNote:
      '天候による欠航・遅延は航空会社の補償対象外となる場合があります。旅行保険の検討をおすすめします。',
    ctaPrompt: '運航状況については各航空会社の公式サイトをご確認ください。',
  },
  {
    id: 'local-transport',
    title: '地方空港から街への移動',
    checklist: [
      '空港リムジンバスの時刻表を事前に確認しましょう',
      'レンタカー会社は事前予約がおすすめです',
      'タクシーの概算料金を調べておくと安心です',
      '鉄道接続がある空港では乗り換えルートを確認しましょう',
      '地域の交通ICカードの利用可否も確認しておきましょう',
    ],
    beginnerTip:
      '地方空港のバスは本数が少ない場合があります。フライト到着に合わせた便を事前にチェックしましょう。',
    cautionNote:
      '最終バスや最終電車の時間を過ぎると、タクシー以外の移動手段がなくなる地域もあります。',
    ctaPrompt: '交通アクセスについてお困りの際はお気軽にご連絡ください。',
  },
  {
    id: 'family-travel',
    title: '子ども連れ・高齢者との空の旅',
    checklist: [
      'お子さまの年齢に応じた搭乗ルールを事前に確認しましょう',
      'ベビーカーの預入方法を確認してください',
      '機内で必要なおむつやミルクは手荷物に入れておきましょう',
      '高齢者の方は優先搭乗サービスをご利用いただけます',
      '車椅子の貸出や搭乗サポートは事前予約がスムーズです',
    ],
    beginnerTip:
      '小さなお子さまとの飛行は耳抜き対策としてラムネやキャンディをお持ちになると安心です。',
    cautionNote:
      '医療機器をお持ちの方は事前に航空会社への連絡が必要な場合があります。',
    ctaPrompt: 'サポートが必要な方はお問い合わせページから事前にご連絡ください。',
  },
];

// ===== FAQデータ =====
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: '空詩航空は実在する航空会社ですか？',
    answer:
      'いいえ、空詩航空は架空の航空会社コンセプトです。このウェブサイトはデザインおよびコンテンツの制作事例として構築されています。実際の航空券予約や運航は行っておりません。',
  },
  {
    question: '掲載されている路線情報は実際のものですか？',
    answer:
      '掲載している路線、時刻、空港情報は架空または編集上の情報を含みます。実際のフライト情報は各航空会社や空港の公式サイトをご確認ください。',
  },
  {
    question: '航空券の予約はできますか？',
    answer:
      'このウェブサイトでは航空券の予約・購入・決済はできません。路線情報は旅の参考としてお楽しみいただくための情報ページです。',
  },
  {
    question: 'お問い合わせフォームから何を質問できますか？',
    answer:
      'ウェブサイトの内容、デザインに関するお問い合わせ、取材・掲載のご依頼、コラボレーションのご提案などをお受けしております。',
  },
  {
    question: '個人情報はどのように扱われますか？',
    answer:
      'お問い合わせフォームからお送りいただいた情報は、ご回答のためのみに使用し、第三者に提供することはありません。詳しくはプライバシーポリシーをご確認ください。',
  },
  {
    question: 'このウェブサイトのコンテンツは転載できますか？',
    answer:
      '当ウェブサイトの文章、デザイン、画像等のコンテンツは空詩航空株式会社に帰属します。無断転載はご遠慮ください。引用やご紹介の際はお問い合わせフォームからご連絡ください。',
  },
];

// ===== お問い合わせ種別 =====
export const inquiryTypes = [
  '路線情報について',
  '機内体験について',
  '取材・掲載について',
  'コラボレーションについて',
  'その他',
];

// ===== プライバシーポリシー =====
export interface LegalSection {
  title: string;
  content: string;
}

export const privacyPolicySections: LegalSection[] = [
  {
    title: '個人情報の取得について',
    content:
      '当サイトでは、お問い合わせフォームをご利用いただく際に、お名前、メールアドレス、お問い合わせ内容等の個人情報をご提供いただく場合があります。これらの情報は、お客様が自発的にご入力いただいた場合に限り取得いたします。',
  },
  {
    title: '利用目的',
    content:
      '取得した個人情報は以下の目的で利用いたします。\n・お問い合わせへの回答およびご連絡\n・サービス改善のための分析（個人を特定しない統計情報として）\n・法令に基づく開示要求への対応\n上記の目的以外で個人情報を使用することはございません。',
  },
  {
    title: 'お問い合わせ情報の管理',
    content:
      'お問い合わせを通じてお預かりした個人情報は、適切な安全管理措置を講じたうえで保管いたします。ご回答完了後、一定期間経過後に安全に削除いたします。保管期間中は不正アクセス、紛失、漏洩等の防止に努めます。',
  },
  {
    title: 'Cookieの利用について',
    content:
      '当サイトではウェブサイトの利便性向上およびアクセス状況の把握のためにCookieを使用する場合があります。Cookieは個人を特定するものではありません。ブラウザの設定により、Cookieの受け取りを拒否することも可能ですが、一部機能がご利用いただけなくなる場合があります。',
  },
  {
    title: 'アクセス解析について',
    content:
      '当サイトでは、Googleアナリティクス等のアクセス解析ツールを利用する場合があります。これらのツールではCookieを使用してデータを収集しますが、個人を特定する情報は含まれません。収集されたデータはGoogleのプライバシーポリシーに基づき管理されます。',
  },
  {
    title: '第三者提供について',
    content:
      'お預かりした個人情報は、以下の場合を除き第三者に提供いたしません。\n・ご本人の同意がある場合\n・法令に基づく開示要求があった場合\n・人の生命、身体または財産の保護のために必要な場合\n・公衆衛生の向上または児童の健全な育成の推進に特に必要な場合',
  },
  {
    title: '安全管理',
    content:
      '個人情報の漏洩、滅失またはき損を防止するため、適切な技術的・組織的安全管理措置を講じます。万が一の漏洩事故が発生した場合は、速やかに対応し、影響範囲の特定と再発防止措置を実施いたします。',
  },
  {
    title: '免責事項',
    content:
      '当サイトに掲載されている情報の正確性、完全性、有用性等について保証するものではありません。当サイトの利用により生じた損害について、当社は一切の責任を負いかねます。また、当サイトからリンクされている外部サイトの内容についても責任を負いません。',
  },
  {
    title: 'お問い合わせ窓口',
    content: `個人情報の取り扱いに関するお問い合わせは、以下の窓口までご連絡ください。\n\n${siteInfo.companyName}\n住所: ${siteInfo.address}\nメール: ${siteInfo.email}\n受付時間: ${siteInfo.businessHours}`,
  },
  {
    title: '改定について',
    content:
      '本プライバシーポリシーは、法令の変更やサービス内容の変更に伴い、予告なく改定する場合があります。改定後のプライバシーポリシーは当サイトに掲載された時点で効力を生じます。',
  },
];

// ===== 利用規約 =====
export const termsSections: LegalSection[] = [
  {
    title: 'サービスの利用条件',
    content:
      '本ウェブサイト（以下「当サイト」）は、空詩航空株式会社（以下「当社」）が運営する架空の航空会社コンセプトサイトです。当サイトをご利用いただくにあたり、以下の利用規約にご同意いただいたものとみなします。当サイトのご利用にあたっては、本規約のほか、関連する法令を遵守してください。',
  },
  {
    title: '掲載情報について',
    content:
      '当サイトに掲載されている情報（路線、空港、サービス内容、画像等を含む）は、コンセプトおよびデザイン事例として作成されたものであり、実在する航空会社、路線、サービスとは関係ありません。情報の正確性、完全性、最新性を保証するものではありません。',
  },
  {
    title: '航空・路線情報について',
    content: `当サイトに掲載されている路線、時刻表、空港情報等は架空のものです。実際のフライト情報、運航状況、料金等については各航空会社および空港の公式サイトをご確認ください。\n\n${aviationDisclaimer}`,
  },
  {
    title: '予約・購入機能について',
    content:
      '当サイトでは、航空券の予約・購入・決済機能は一切提供しておりません。「路線を見る」「路線を確認」等のボタンやリンクは、路線情報の閲覧を目的としたものであり、予約や購入手続きにつながるものではありません。',
  },
  {
    title: '禁止事項',
    content:
      '当サイトのご利用にあたり、以下の行為を禁止します。\n・法令または公序良俗に反する行為\n・当社または第三者の知的財産権、プライバシー権等を侵害する行為\n・当サイトの運営を妨害する行為\n・虚偽の情報を送信する行為\n・営利目的での無断転載・複製\n・その他当社が不適切と判断する行為',
  },
  {
    title: '免責事項',
    content:
      '当サイトの利用により生じた損害（直接的、間接的、偶発的、結果的損害を含む）について、当社は一切の責任を負いません。当サイトの情報に基づいて行われた判断や行動の結果について、当社は責任を負わないものとします。',
  },
  {
    title: '知的財産権',
    content:
      '当サイトに掲載されているテキスト、画像、デザイン、ロゴ、レイアウト等のコンテンツに関する知的財産権は当社に帰属します。これらを当社の許諾なく複製、転載、改変、配布等することを禁止します。',
  },
  {
    title: '外部リンクについて',
    content:
      '当サイトには外部ウェブサイトへのリンクが含まれる場合がありますが、リンク先のコンテンツや運営について当社は関知せず、一切の責任を負いません。外部サイトの利用は各サイトの利用規約に従ってください。',
  },
  {
    title: 'コンテンツ変更について',
    content:
      '当社は、当サイトのコンテンツを予告なく変更、追加、削除する場合があります。また、やむを得ない事由により当サイトの運営を一時的に中断または終了する場合があります。',
  },
  {
    title: '準拠法',
    content:
      '本利用規約は日本法に準拠し、日本法に従って解釈されるものとします。本規約に関連する紛争については、東京地方裁判所を第一審の専属的合意管轄裁判所とします。',
  },
  {
    title: 'お問い合わせ',
    content: `本利用規約に関するお問い合わせは、以下の窓口までご連絡ください。\n\n${siteInfo.companyName}\n住所: ${siteInfo.address}\nメール: ${siteInfo.email}\n受付時間: ${siteInfo.businessHours}`,
  },
];

// ===== Aboutページデータ =====
export const aboutData = {
  philosophy: {
    title: '空詩航空の理念',
    content:
      '空詩航空は、「空から、日本の旅をやさしくつなぐ」を理念に掲げる架空の地域航空ブランドです。大きな空港だけではなく、地方の小さな空港や離島、山あいの滑走路にも翼を届け、移動そのものを旅の一部として楽しめる体験を目指しています。',
  },
  regionalFocus: {
    title: '地域航空へのまなざし',
    content:
      '日本には大都市圏以外にも、豊かな自然、文化、食を持つ魅力的な地域が数多く存在します。しかし、交通アクセスの問題から訪れにくい場所も少なくありません。空詩航空は、そうした地域と人々をやさしくつなぐ架け橋でありたいと考えています。',
  },
  calmTravel: {
    title: '穏やかな空の旅',
    content:
      '慌ただしい移動ではなく、空の上の時間そのものを楽しんでいただきたい。窓の外に広がる日本の風景、地域ならではのドリンク、静かな機内空間——空詩航空が提案するのは、旅のはじまりを穏やかに迎える体験です。',
  },
  accessibility: {
    title: 'アクセシビリティと安全',
    content:
      'すべてのお客様に安心してご利用いただけるよう、バリアフリー対応、優先搭乗サービス、聴覚・視覚支援など、多様なニーズに応えるサービスを想定しています。安全を最優先に、心地よい空の旅を実現します。',
  },
};
