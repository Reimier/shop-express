import { get, ref } from "firebase/database";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import { auth, db } from "./firebase-config";
import LoginPage from "./pages/LoginPage/LoginPage";
import HomePage from "./pages/HomePage/HomePage";
import { HashRouter, Route, Routes, Navigate } from "react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import NavBar from "./components/NavBar/Navbar";
import NavBar2 from "./components/NavBar2/NavBar2";
import ProductView from "./pages/ProductView/ProductView";
import Categories from "./components/Categories/Categories";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import ContactPage from "./pages/ContactPage/ContactPage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./ScrollToTop";

function App() {
  const [user, setUser] = useState();
  const [hasData, setHasData] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        get(ref(db, `/users/${u.uid}`))
          .then((snapshot) => {
            setHasData(snapshot.exists());
          })
          .catch((err) => {
            console.error("DB error:", err);
          })
          .finally(() => {
            setLoading(false);
          });
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", color: "#FF5722", fontWeight: "600", fontSize: "18px" }}>
        Loading Shop Express...
      </div>
    );
  }

  return (
    <HashRouter>
      <ScrollToTop />
      {!user && (
        <>
          <NavBar />
          <Categories />
        </>
      )}

      {user && (
        <>
          <NavBar2 />
          <Categories />
        </>
      )}

      <Routes>
        {!user && (
          <>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products/:id" element={<ProductView />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/*" element={<Navigate to="/home" />} />
          </>
        )}

        {user && (
          <>
            <Route path="/home" element={<HomePage />} />
            <Route path="/products/:id" element={<ProductView />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/*" element={<Navigate to="/home" />} />
          </>
        )}
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;
