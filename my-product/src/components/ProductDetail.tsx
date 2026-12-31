import React, { useEffect, useState } from "react";
import { useParams, useNavigate, data } from "react-router-dom"; //상세페이지는 파라미터값이있어야해서 useParams
import { ProductApi } from "../api/axiosInstance";
import type { ProductDto } from "../types/Product";
import "./ProductDetail.css";

const ProductDetail: React.FC = () => {
  const { num } = useParams<{ num: string }>(); //값넣을때 {num: string}이런식
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDto | null>(null);

  useEffect(() => {
    if (num) {
      ProductApi.getDetail(Number(num))
        .then((res) => setProduct(res.data))
        .catch(console.error); //통신
    }
  }, [num]); //num은 계속변하니까 의존성배열에넣기

  const handleUpdate = async () => {
    if (!product) return; //값이 null일수도있어서

    if (!product.name.trim()) {
      return alert("상품을 입력해주세요");
    }

    await ProductApi.update(Number(num), product); // 번호 먼저 받고 수정값 받음
    alert("수정완료");
    navigate("/");
  };

  const handleDelete = async () => {
    if (!window.confirm("정말로 삭제하시겠습니까?")) {
      return;
    } //삭제 완료창 취소 메세지

    await ProductApi.delete(Number(num)); // 번호 먼저 받고 수정값 받음
    alert("삭제완료");
    navigate("/");
  };

  if (!product) return <div className="detail-page">Loding...</div>;

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h2>상품 상세 정보</h2>

        <div className="form-group">
          <label>상품명</label>
          <input
            key={`name-${num}`}
            className="input-field"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label>가격</label>
          <input
            key={`price-${num}`}
            className="input-field"
            type="number"
            value={product.price || 0}
            onChange={(e) =>
              setProduct({ ...product, price: Number(e.target.value) })
            }
          />
        </div>

        <div className="form-group">
          <label>수량</label>
          <input
            key={`amount-${num}`}
            className="input-field"
            type="number"
            value={product.amount || 0}
            onChange={(e) =>
              setProduct({ ...product, amount: Number(e.target.value) })
            }
          />
        </div>
        {/* `amount-${num}` 해당 제품 번호의 수량*/}
        <div className="button-group">
          <button className="btn btn-list" onClick={() => navigate("/")}>
            목록으로
          </button>
          <button className="btn btn-update" onClick={handleUpdate}>
            수정 완료
          </button>
          <button className="btn btn-delete" onClick={handleDelete}>
            삭제
          </button>
        </div>
        {/* navigate는 React에서 다른 주소로 이동할 때 사용하는 함수*/}
      </div>
    </div>
  );
};

export default ProductDetail;
