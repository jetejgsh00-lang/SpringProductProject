import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//"react-router-dom" 페이지 이동용
import ProductList from "./components/ProductList";
import ProductWrite from "./components/ProductWrite";
import ProductDetail from "./components/ProductDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductList />} />

        <Route path="/product/write" element={<ProductWrite />} />

        <Route path="/product/:num" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}
//"/product/write" 리스트경로랑 같아야함
export default App;
