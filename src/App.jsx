import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Process from "./components/Process";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import CartPage from "./components/CartPage";
import Login from "./components/Login";
import CheckoutPage from "./components/CheckoutPage";
import PaymentPage from "./components/PaymentPage";
import OrderSuccess from "./components/OrderSuccess";
import CategoryProducts from "./components/CategoryProducts";
import ProfilePage from "./components/ProfilePage";
import OrderBill from "./components/OrderBill";

import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminOrders from "./admin/AdminOrders";
import AdminProducts from "./admin/AdminProducts";
import AdminCategories from "./admin/AdminCategories";
import AdminUsers from "./admin/AdminUsers";
import AdminReviews from "./admin/AdminReviews";
import AdminLogin from "./admin/AdminLogin";
import { useData } from "./context/DataContext";

function AppContent() {
  const [isDark, setIsDark] = useState(false);
  
  // 👤 user
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("grocifyUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("grocifyUser"));

  // cart items
  const [cartItems, setCartItems] = useState([]);
  
  // category filter (Home Page)
  const [selectedCategory, setSelectedCategory] = useState(null);

  // address state
  const [address, setAddress] = useState(() => {
    const saved = localStorage.getItem("grocifyAddress");
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdminAuth, setIsAdminAuth] = useState(() => !!localStorage.getItem("grocifyAdminSession"));

  const { addOrder } = useData();

  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem("grocifyUser");
    setCartItems([]);
    navigate("/");
  };

  const handleAdminLogout = () => {
    setIsAdminAuth(false);
    localStorage.removeItem("grocifyAdminSession");
    navigate("/");
  };

  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      alert("Please login or signup first!");
      navigate("/login");
      return;
    }
    setCartItems((prev) => [...prev, product]);
  };

  const handleIncreaseQty = (productId) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === productId);
      if (!found) return prev;
      return [...prev, found];
    });
  };

  const handleDecreaseQty = (productId) => {
    setCartItems((prev) => {
      const index = prev.findIndex((p) => p.id === productId);
      if (index === -1) return prev;
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const appClasses = isDark ? "min-h-screen bg-mesh-dark text-slate-100" : "min-h-screen bg-mesh-light text-slate-900";

  // CUSTOMER LAYOUT WRAPPER
  const CustomerLayout = ({ children }) => (
    <>
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        cartCount={cartItems.length}
        onCartClick={() => isLoggedIn ? navigate("/cart") : navigate("/login")}
        onLogoClick={() => navigate("/")}
        isLoggedIn={isLoggedIn}
        onLoginClick={() => navigate("/login")}
        onProfileClick={() => navigate("/profile")}
        user={user}
        onLogout={handleLogout}
      />
      {children}
    </>
  );

  return (
    <div className={appClasses}>
      <Routes>
        {/* ==================================
            CUSTOMER ROUTES
        ================================== */}
        <Route path="/" element={
          <CustomerLayout>
            <Hero isDark={isDark} />
            <Categories isDark={isDark} selectedCategory={selectedCategory} onCategorySelect={setSelectedCategory} onSeeAll={(cat) => navigate(`/category/${cat}`)} />
            <Products isDark={isDark} onAddToCart={handleAddToCart} selectedCategory={selectedCategory} />
            <Benefits isDark={isDark} />
            <Process isDark={isDark} />
            <Contact isDark={isDark} />
            <Footer isDark={isDark} />
          </CustomerLayout>
        } />

        <Route path="/login" element={
          <CustomerLayout>
            <Login isDark={isDark} onLoginSuccess={(userData) => {
              setUser(userData);
              setIsLoggedIn(true);
              localStorage.setItem("grocifyUser", JSON.stringify(userData));
              navigate("/");
            }} />
          </CustomerLayout>
        } />

        <Route path="/cart" element={
          isLoggedIn ? (
            <CustomerLayout>
              <CartPage isDark={isDark} cartItems={cartItems} onBack={() => navigate("/")} onIncreaseQty={handleIncreaseQty} onDecreaseQty={handleDecreaseQty} onRemoveItem={handleRemoveItem} onPlaceOrder={() => navigate("/checkout")} />
            </CustomerLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/checkout" element={
          isLoggedIn ? (
            <CustomerLayout>
              <CheckoutPage isDark={isDark} cartItems={cartItems} user={user} address={address} setAddress={(newAddress) => { setAddress(newAddress); localStorage.setItem("grocifyAddress", JSON.stringify(newAddress)); }} onBack={() => navigate("/cart")} onProceed={() => navigate("/payment")} />
            </CustomerLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/payment" element={
          isLoggedIn ? (
            <CustomerLayout>
              <PaymentPage isDark={isDark} cartItems={cartItems} user={user} address={address} onBack={() => navigate("/checkout")} onEditAddress={() => navigate("/checkout")} onPaymentSuccess={(method) => {
                const newOrder = { 
                  id: Date.now(), 
                  items: cartItems, 
                  total: cartItems.reduce((sum, item) => sum + (item.priceValue || 0), 0), 
                  date: new Date().toLocaleString(), 
                  paymentMethod: method, 
                  address, 
                  user,
                  status: "Pending"
                };
                addOrder(newOrder);
                setCartItems([]);
                navigate("/success");
              }} />
            </CustomerLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/success" element={
          isLoggedIn ? (
            <CustomerLayout>
              <OrderSuccess isDark={isDark} onBackHome={() => navigate("/")} />
            </CustomerLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/profile" element={
          isLoggedIn ? (
            <CustomerLayout>
              <ProfilePage isDark={isDark} user={user} onBack={() => navigate("/")} onViewBill={(order) => { /* Handle bill viewing via state or route */ }} />
            </CustomerLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/category/:categoryName" element={
          <CustomerLayout>
            <CategoryProducts isDark={isDark} categoryName="all" onBack={() => navigate("/")} onAddToCart={handleAddToCart} />
          </CustomerLayout>
        } />

        {/* ==================================
            ADMIN ROUTES
        ================================== */}
        <Route path="/admin/login" element={
          <AdminLogin isDark={isDark} onAdminLogin={() => {
            setIsAdminAuth(true);
            localStorage.setItem("grocifyAdminSession", "true");
            navigate("/admin/dashboard");
          }} />
        } />

        <Route path="/admin/*" element={
          isAdminAuth ? (
            <AdminLayout isDark={isDark} setIsDark={setIsDark} currentTab={window.location.pathname.split("/").pop()} setCurrentTab={(tab) => navigate(`/admin/${tab}`)} onExitAdmin={handleAdminLogout}>
               <Routes>
                  <Route path="dashboard" element={<AdminDashboard isDark={isDark} />} />
                  <Route path="orders" element={<AdminOrders isDark={isDark} />} />
                  <Route path="products" element={<AdminProducts isDark={isDark} />} />
                  <Route path="categories" element={<AdminCategories isDark={isDark} />} />
                  <Route path="users" element={<AdminUsers isDark={isDark} />} />
                  <Route path="reviews" element={<AdminReviews isDark={isDark} />} />
                  <Route path="*" element={<Navigate to="dashboard" />} />
               </Routes>
            </AdminLayout>
          ) : <Navigate to="/admin/login" />
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
