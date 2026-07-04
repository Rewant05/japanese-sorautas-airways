export const siteInfo = {
  name: '空詩航空',
  nameRomanized: 'Sorauta Airways',
  description:
    '空詩航空は、日本各地の地方都市、島、山あいの空港をつなぐ架空の地域航空ブランドです。移動そのものを旅のはじまりとして楽しむ体験を提案します。',
};

export const navLinks = [
  { label: '私たちについて', href: '/about' },
  { label: '路線', href: '/routes' },
  { label: '機内体験', href: '/cabin' },
  { label: '旅のガイド', href: '/guide' },
  { label: 'お問い合わせ', href: '/contact' },
];

export const navCta = { label: '路線を確認', href: '/routes' };

export type DepartureRoute = {
  id: string;
  origin: string;
  destination: string;
  status: string;
  gate: string;
  flightCode: string;
  departureTime: string;
};

export const departureRoutes: DepartureRoute[] = [
  {
    id: 'tokyo-hakodate',
    origin: '東京',
    destination: '函館',
    status: '搭乗中',
    gate: 'A2',
    flightCode: 'SA-101',
    departureTime: '08:30',
  },
  {
    id: 'osaka-kagoshima',
    origin: '大阪',
    destination: '鹿児島',
    status: '定刻',
    gate: 'B4',
    flightCode: 'SA-205',
    departureTime: '10:15',
  },
  {
    id: 'fukuoka-miyazaki',
    origin: '福岡',
    destination: '宮崎',
    status: '定刻',
    gate: 'C1',
    flightCode: 'SA-312',
    departureTime: '12:40',
  },
  {
    id: 'nagoya-matsuyama',
    origin: '名古屋',
    destination: '松山',
    status: '準備中',
    gate: 'A5',
    flightCode: 'SA-408',
    departureTime: '14:00',
  },
  {
    id: 'sapporo-kushiro',
    origin: '札幌',
    destination: '釧路',
    status: '定刻',
    gate: 'B2',
    flightCode: 'SA-515',
    departureTime: '07:45',
  },
  {
    id: 'naha-ishigaki',
    origin: '那覇',
    destination: '石垣',
    status: '搭乗中',
    gate: 'D3',
    flightCode: 'SA-620',
    departureTime: '09:00',
  },
];
