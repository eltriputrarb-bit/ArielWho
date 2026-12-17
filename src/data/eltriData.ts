import type { EducationEntry, GalleryItem } from '../types';

export const FEATURED_PHOTO: GalleryItem = {
  id: 'kota-makassar',
  category: 'photography',
  tag: 'PHOTO',
  date: '10/05 Mei 2026',
  title: 'Kota Makassar',
  description:
    'Dokumentasi jalan layang di Kota Makassar saat hujan melalui kaca depan kendaraan.',
  author: '',
  source: 'SOURCE //',
  specs: '4:3 · RAW',
  image: '/gallery/6c5a4e4680060267c61.jpg',
  imageAlt:
    'Raindrops on a windshield overlooking an urban overpass and highway in overcast weather',
  icon: 'arrow_outward',
  visualType: 'photo',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kota-makassar',
    category: 'photography',
    tag: 'PHOTO',
    date: '10/05 Mei 2026',
    title: 'KOTA MAKASSAR',
    description: 'Detail crop · Concrete & overcast sky',
    author: '',
    image: '/gallery/6c5a4e4680060267c61.jpg',
    imageAlt: 'Detail crop of rain droplets and highway overpass perspective',
    imagePosition: 'object-top',
    icon: 'photo_camera',
    visualType: 'photo',
  },
  {
    id: 'hutan sendiri',
    category: 'video',
    tag: 'VIDEO',
    date: '11/12 Desember 2026',
    title: 'Hutan',
    description: 'Dokumentasi visual terbaru — rekaman lapangan suasana hutan',
    author: '',
    source: 'SOURCE // HUTAN.MP4',
    specs: 'MP4 · 2026',
    video: '/videos/hutan.mp4',
    icon: 'play_circle',
    visualType: 'video',
  },
  {
    id: 'Good afternoon',
    category: 'photography',
    tag: 'PHOTO',
    date: '17/12 Desember 2026',
    title: 'Good afternoon',
    description: 'Detail crop · Concrete & overcast sky',
    author: '',
    image: '/gallery/f2ab13d9ae4cd85372.jpg',
    imageAlt: 'Detail crop of rain droplets and highway overpass perspective',
    imagePosition: 'object-top',
    icon: 'photo_camera',
    visualType: 'photo',
  }
];

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'XXX',
    period: '2023 - 2026',
    level: 'SEKOLAH',
    school: 'XXX XXXXX XXX',
    statusLabel: 'STATUS',
    statusValue: '2023 - 2026',
    icon: 'school',
    isCurrent: true,
  },
  {
    id: 'smp',
    period: '2020 - 2023',
    level: 'SEKOLAH MENENGAH PERTAMA',
    school: 'SMP Katolik Rajawali',
    statusLabel: 'LULUS',
    statusValue: '2020 - 2023',
    icon: 'menu_book',
  },
  {
    id: 'sd',
    period: '2014 - 2020',
    level: 'SEKOLAH DASAR',
    school: 'SD Katolik Rajawali',
    statusLabel: 'LULUS',
    statusValue: '2014 - 2020',
    icon: 'history_edu',
  },
];
