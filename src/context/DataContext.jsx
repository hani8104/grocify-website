import React, { createContext, useContext, useState, useEffect } from "react";
import initialProducts from "../data/products";
import initialCategories from "../data/categories";
import initialReviews from "../data/reviews";

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  // PRODUCTS
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("grocify_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // CATEGORIES
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("grocify_categories");
    return saved ? JSON.parse(saved) : initialCategories;
  });

  // REVIEWS
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("grocify_reviews");
    return saved ? JSON.parse(saved) : initialReviews;
  });

  // ORDERS
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("grocifyOrders");
    return saved ? JSON.parse(saved) : [];
  });

  // USERS
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("grocify_all_users");
    if (saved) return JSON.parse(saved);
    
    // Initial user if none exists
    const adminUser = { id: 1, name: "Admin", email: "admin@grocify.com", role: "admin" };
    return [adminUser];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("grocify_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("grocify_categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("grocify_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("grocifyOrders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("grocify_all_users", JSON.stringify(users));
  }, [users]);

  // CRUD OPERATIONS

  // Products
  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    setProducts((prev) => [newProduct, ...prev]);
  };
  const updateProduct = (id, updatedProduct) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...updatedProduct, id } : p)));
  };
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Categories
  const addCategory = (category) => {
    const newCategory = { ...category, id: Date.now() };
    setCategories((prev) => [...prev, newCategory]);
  };
  const updateCategory = (id, updatedCategory) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...updatedCategory, id } : c)));
  };
  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // Orders
  const addOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
  };
  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };
  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  // Reviews
  const deleteReview = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };
  const updateReview = (id, updatedReview) => {
     setReviews((prev) => prev.map(r => r.id === id ? { ...updatedReview, id } : r));
  }

  // Users
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    getCategoryById: (id) => categories.find(c => c.id === id),
    addCategory,
    updateCategory,
    deleteCategory,
    reviews,
    deleteReview,
    updateReview,
    orders,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    users,
    deleteUser,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
