import axios from "axios";
import type { ProductDto, ProductInput } from "../types/Product";
import { data } from "react-router-dom";

const instance = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const ProductApi = {
  getList: () => instance.get<ProductDto[]>("/product"),
  insert: (data: ProductInput) => instance.post<string>("/product", data),
  getDetail: (num: number) => instance.get<ProductDto>(`/product/${num}`),
  update: (num: number, data: ProductInput) =>
    instance.put<string>(`/product/${num}`, data),
  delete: (num: number) => instance.delete<string>(`/product/${num}`),
  //한번호의 dto정보를 가져와서 get방식으로 값이랑 문자랑 섞어서 경로
}; //instance 가 /api 여서 경로가이어짐 //insert할때 num이 필요해서 ProductInput를 data로 넣어서 경로에서 호출
//instance는 스프링에 데이터를 보냄
//디테일의 정의 등록
