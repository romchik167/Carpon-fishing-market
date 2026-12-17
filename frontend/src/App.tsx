// npm i && npm run dev
import { useState } from "react";
import { ProductSearch } from "./features/products/components/ProductSearch";
import { ProductsList } from "./features/products/components/ProductsList";
import { MOCK_PRODUCTS } from "./features/products/data/mockProducts";
import { UserForm } from "./features/users/components/UserForm";
import { UsersList } from "./features/users/components/UsersList";
import { useUsers } from "./features/users/hooks/useUsers";
import { CartProvider } from "./features/cart/components/CartProvider";
import { CartSummary } from "./features/cart/components/CartSummary";
import { Header } from "./components/Header";

function App() {
  const { users, addUser, deleteUser } = useUsers();
  const [searchQuery, setSearchQuery] = useState("");

  const cleanText = searchQuery.trim().toLowerCase();
  const visibleProducts = MOCK_PRODUCTS.filter((product) => {
    const byTitle = product.title.toLowerCase().includes(cleanText);
    const byCategory = product.category.toLowerCase().includes(cleanText);
    const bySpecs = product.specs.toLowerCase().includes(cleanText);
    return byTitle || byCategory || bySpecs;
  });

  return (
    <CartProvider>
      <div className="container-fluid py-4 px-4">
        <Header />
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-5 col-lg-4">
            <UserForm onAddUser={addUser} />
          </div>
          <div className="col-12 col-md-7 col-lg-8">
            <UsersList users={users} onDelete={deleteUser} />
          </div>
        </div>
        <div className="mt-5 d-flex flex-column gap-2">
          <ProductSearch onSearch={setSearchQuery} />
          <ProductsList
            products={visibleProducts}
          />
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
