import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import PeriodTracker from "./components/PeriodTracker";
import Survey from "./components/Survey";
import Testimonials from "./components/Testimonials";
import Products from "./components/Products";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import HerbalFlavours from "./components/HerbalFlavours";
import BottomBenefits from "./components/BottomBenefits";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import FlavoursPage from "./components/FlavoursPage";
import UserProfile from "./pages/UserProfile";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import HomeProductsPreview from "./components/homePreviewProducts";
import BlogHighlights from "./components/BlogHighlights";
import Contact from "./pages/Contact";
import Faqs from "./pages/Faqs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Hero />

              {/* Existing Herbal Landing Flavours */}
              {/* <HerbalFlavours /> */}

              {/* <Survey /> */}
              <HomeProductsPreview />
              {/* <BottomBenefits/> */}

              {/* <WhyChooseUs /> */}
              {/* <Stats /> */}
              {/* <PeriodTracker /> */}

              {/* <Testimonials /> */}
              {/* <Products /> */}

              {/* <FAQ /> */}
            </>
          }
        />

        <Route path="/Survey" element={<Survey />} />

        {/* PRODUCTS PAGE */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />

        {/* SEPARATE FLAVOURS PAGE */}
        <Route path="/flavours" element={<FlavoursPage />} />

        {/* WHY PADKINGO PAGE */}
        <Route
          path="/why-padkingoo"
          element={<BlogHighlights />}
        />

        {/* BLOGS LIST & DETAILS PAGES */}
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogDetails />} />

        {/* PROFILE PAGE */}
        <Route path="/profile" element={<UserProfile />} />

        {/* LOGIN PAGE */}
        <Route path="/login" element={<Login />} />

        {/* CART PAGE */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* CUSTOMER SUPPORT */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faqs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />

        {/* ORDERS */}
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}