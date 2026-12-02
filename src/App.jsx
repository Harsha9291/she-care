import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Loaded immediately (on every page / the home page)
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import HomeProductsPreview from "./components/homePreviewProducts";
import Seo, { organizationLd, websiteLd } from "./components/Seo";

// Every other page is split into its own file and downloaded only when visited
const Survey = lazy(() => import("./components/Survey"));
const Products = lazy(() => import("./components/Products"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const FlavoursPage = lazy(() => import("./components/FlavoursPage"));
const BlogHighlights = lazy(() => import("./components/BlogHighlights"));
const Blogs = lazy(() => import("./pages/Blogs"));
const BlogDetails = lazy(() => import("./pages/BlogDetails"));
const UserProfile = lazy(() => import("./pages/UserProfile"));
const Login = lazy(() => import("./pages/Login"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Contact = lazy(() => import("./pages/Contact"));
const Faqs = lazy(() => import("./pages/Faqs"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const MyOrders = lazy(() => import("./pages/MyOrders"));
const OrderDetails = lazy(() => import("./pages/OrderDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-[#F7FAF3]">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
  </div>
);

// Static page + its SEO tags
const Page = ({ seo, children }) => (
  <>
    <Seo {...seo} />
    {children}
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <Navbar />

      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* HOME PAGE */}
            <Route
              path="/"
              element={
                <Page seo={{ jsonLd: [organizationLd(), websiteLd()] }}>
                  <Hero />
                  <HomeProductsPreview />
                </Page>
              }
            />

            <Route
              path="/Survey"
              element={
                <Page
                  seo={{
                    title: "Share Your Feedback",
                    description:
                      "Take the PadKingoo period care survey and help us build better, more comfortable herbal sanitary pads and period products.",
                  }}
                >
                  <Survey />
                </Page>
              }
            />

            {/* PRODUCTS */}
            <Route
              path="/products"
              element={
                <Page
                  seo={{
                    title: "Herbal Sanitary Pads, Menstrual Cups & Period Care Products",
                    description:
                      "Explore PadKingoo's herbal-inspired range: regular, XL, overnight and heavy-flow sanitary pads, menstrual cups, panty liners, period underwear and tampons.",
                  }}
                >
                  <Products />
                </Page>
              }
            />
            <Route path="/products/:slug" element={<ProductDetails />} />

            <Route
              path="/flavours"
              element={
                <Page
                  seo={{
                    title: "Herbal Flavours – Neem, Aloe Vera, Lavender, Rose & Mint",
                    description:
                      "Discover PadKingoo flavours: Neem Care, Aloe Vera Soothing, Lavender Fresh, Rose Soft and Mint Cool — herbal-inspired freshness for your period days.",
                  }}
                >
                  <FlavoursPage />
                </Page>
              }
            />

            <Route
              path="/why-padkingoo"
              element={
                <Page
                  seo={{
                    title: "Why PadKingoo – Period Care Guides & Herbal Care Insights",
                    description:
                      "Honest, practical guides on periods, comfort and herbal care from PadKingoo — pad changing, cramps relief, menstrual cups, nutrition and more.",
                  }}
                >
                  <BlogHighlights />
                </Page>
              }
            />

            {/* BLOGS */}
            <Route
              path="/blogs"
              element={
                <Page
                  seo={{
                    title: "Period Care Blog – Guides, Tips & Herbal Care",
                    description:
                      "Read PadKingoo's period care blog: how often to change pads, natural cramp relief, menstrual cups for beginners, what to eat on your period and more.",
                  }}
                >
                  <Blogs />
                </Page>
              }
            />
            <Route path="/blogs/:slug" element={<BlogDetails />} />

            {/* CUSTOMER SUPPORT */}
            <Route
              path="/contact"
              element={
                <Page
                  seo={{
                    title: "Contact Us",
                    description:
                      "Contact PadKingoo customer support for questions about products, orders, feedback or partnerships. We're happy to help.",
                  }}
                >
                  <Contact />
                </Page>
              }
            />
            <Route path="/faq" element={<Faqs />} />
            <Route
              path="/privacy-policy"
              element={
                <Page
                  seo={{
                    title: "Privacy Policy",
                    description:
                      "How PadKingoo collects, uses and protects your personal information, and the choices and rights you have.",
                  }}
                >
                  <PrivacyPolicy />
                </Page>
              }
            />
            <Route
              path="/terms"
              element={
                <Page
                  seo={{
                    title: "Terms & Conditions",
                    description:
                      "The terms for using the PadKingoo website and ordering from us — orders, cash on delivery, cancellations, delivery and returns.",
                  }}
                >
                  <Terms />
                </Page>
              }
            />

            {/* ACCOUNT & CHECKOUT — private pages, kept out of search results */}
            <Route path="/profile" element={<Page seo={{ title: "My Profile", noindex: true }}><UserProfile /></Page>} />
            <Route path="/login" element={<Page seo={{ title: "Login", noindex: true }}><Login /></Page>} />
            <Route path="/cart" element={<Page seo={{ title: "Cart", noindex: true }}><Cart /></Page>} />
            <Route path="/checkout" element={<Page seo={{ title: "Checkout", noindex: true }}><Checkout /></Page>} />
            <Route path="/orders" element={<Page seo={{ title: "My Orders", noindex: true }}><MyOrders /></Page>} />
            <Route path="/orders/:id" element={<Page seo={{ title: "Order Details", noindex: true }}><OrderDetails /></Page>} />

            {/* 404 */}
            <Route path="*" element={<Page seo={{ title: "Page Not Found", noindex: true }}><NotFound /></Page>} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
