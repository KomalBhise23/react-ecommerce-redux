import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { useSelector } from "react-redux";

import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import { AuthContext } from "./context/AuthContext";

function App() {
  const { isLoggedIn, logout } = useContext(AuthContext);

  const cartItems = useSelector((state) => state.cart);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
  <nav className="navbar">
  <h2 className="logo">MyShop</h2>

  <div className="nav-right">
    <Link to="/">Home</Link>

    <Link to="/cart">
      Cart
      <span className="cart-badge">{totalItems}</span>
    </Link>

    {!isLoggedIn ? (
      <>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>
    ) : (
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    )}
  </div>
</nav>


      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ProductList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
