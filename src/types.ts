export interface CartItem {
  name: string;
  size: string;
  price: number;
  qty: number;
  img: string;
  isCustomSvg?: boolean;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  comment: string;
  stars: number;
  date: string;
}

export interface GalleryImage {
  type: 'url' | 'svg';
  value: string;
}
