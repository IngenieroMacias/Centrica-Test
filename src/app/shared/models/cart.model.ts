export interface Product {
  id: number;
  title: string;
  description: string;
  source: string;
  link: string;
  imageUrl: string;
  rating: number;
  ratingCount: number;
  productId: string;
  originalPrice?: number;
  price: string;
  specs:string[];
  quantity: number;

}



export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

