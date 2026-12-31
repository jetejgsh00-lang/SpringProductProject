import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import type { ProductInput } from "../types/Product";

interface Props {
  initialValue?: ProductInput;
  submitLabel: string;
  onSave: (product: ProductInput) => Promise<void>;
}

export default function ProductForm({ initialValue, submitLabel, onSave }: Props) {
  const [name, setName] = useState(initialValue?.name ?? "");
  const [price, setPrice] = useState(String(initialValue?.price ?? ""));
  const [amount, setAmount] = useState(String(initialValue?.amount ?? ""));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const productName = name.trim();
    if (!productName || Array.from(productName).length > 20) {
      setError("상품명은 1~20자로 입력하세요.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave({ name: productName, price: Number(price), amount: amount === "" ? null : Number(amount) });
    } catch {
      setError("저장하지 못했습니다. 서버 상태를 확인하고 다시 시도하세요.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={saving}>
        <label htmlFor="name">상품명</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        <label htmlFor="price">가격 (원)</label>
        <input id="price" type="number" min="0" max="2147483647" step="1" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <label htmlFor="amount">수량 (선택)</label>
        <input id="amount" type="number" min="0" max="2147483647" step="1" value={amount} onChange={(e) => setAmount(e.target.value)} />
        {error && <p role="alert">{error}</p>}
        <div className="actions"><button type="submit">{saving ? "저장 중..." : submitLabel}</button><Link to="/">목록</Link></div>
      </fieldset>
    </form>
  );
}