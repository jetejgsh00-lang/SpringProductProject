export interface ProductDto {
  num: number;
  name: string;
  price: number;
  amount: number | null; // 상품만등록할수있어서
}

export type ProductInput = Omit<ProductDto, "num">;
//Omit 이라는 객체를 불러야함 (기존 타입의 특정 속성을 제외한 새 타입을 만드는 기능)
//ProductInput 객체만듬
//num을 제외
/*
type ProductInput = {
  name: string;
  price: number;
  amount: number;
};
구조가 이런식임
(상품등록할때만 num사용)
*/
