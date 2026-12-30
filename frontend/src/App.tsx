// npm i && npm run dev
import { CartProvider } from "./features/cart/components/CartProvider";
import { Header } from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";
import { CartPage } from "./pages/CartPage";
import { UsersPage } from "./pages/UsersPage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="container-fluid py-3 py-md-4 px-3 px-md-4">
          <Header />
          <Routes>
            <Route element={<CatalogPage />} path="/"></Route>
            <Route element={<CartPage />} path="/cart"></Route>
            <Route element={<UsersPage />} path="/users"></Route>
            <Route
              element={<ProductDetailsPage />}
              path="/products/:id"
            ></Route>
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
