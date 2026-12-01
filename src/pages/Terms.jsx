import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import { SUPPORT_EMAIL } from "../data/site";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const sections = [
  {
    id: "acceptance",
    title: "Accepting these terms",
    content: (
      <p>
        These Terms &amp; Conditions apply to your use of the PadKingoo website and any order you place through it. By
        using the website you agree to these terms and to our <Link to="/privacy-policy">Privacy Policy</Link>. If you
        do not agree, please do not use the website.
      </p>
    ),
  },
  {
    id: "account",
    title: "Your account",
    content: (
      <ul>
        <li>You log in using a one-time code sent to your email. Keep access to your email account secure.</li>
        <li>Please give accurate details, especially your phone number and delivery address.</li>
        <li>
          If you are under 18, use the website and place orders only with the consent of a parent or guardian.
        </li>
        <li>We may suspend accounts that are misused or used for fraud.</li>
      </ul>
    ),
  },
  {
    id: "products",
    title: "Products and availability",
    content: (
      <ul>
        <li>
          Products marked <strong>"Coming Soon"</strong> are previews of our upcoming range and cannot be ordered yet.
        </li>
        <li>
          We try to show products, colours and packaging accurately, but images are for illustration and the actual
          product may look slightly different.
        </li>
        <li>All products are subject to availability. Stock shown on the website may change at any time.</li>
      </ul>
    ),
  },
  {
    id: "prices-payment",
    title: "Prices and payment",
    content: (
      <ul>
        <li>All prices are in Indian Rupees (₹) and include applicable taxes unless stated otherwise.</li>
        <li>Any delivery charge is shown in your cart before you place the order.</li>
        <li>Orders are currently paid by <strong>Cash on Delivery</strong>. Please keep the exact amount ready.</li>
        <li>
          If a product is listed at a clearly incorrect price because of an error, we may cancel the order and will let
          you know.
        </li>
      </ul>
    ),
  },
  {
    id: "orders",
    title: "Orders and cancellation",
    content: (
      <ul>
        <li>An order is accepted when you receive an order number on the website.</li>
        <li>
          You can cancel your order yourself from <Link to="/orders">My Orders</Link> while it is in the{" "}
          <strong>Order Placed</strong> or <strong>Confirmed</strong> stage. Once it is processing or shipped, contact
          us and we'll do our best to help.
        </li>
        <li>
          We may cancel an order if a product becomes unavailable, the delivery address cannot be serviced, or we
          suspect misuse. Cancelled cash-on-delivery orders are not charged.
        </li>
      </ul>
    ),
  },
  {
    id: "delivery",
    title: "Delivery",
    content: (
      <p>
        We deliver to the address you provide. Delivery times are estimates and can be affected by location, courier
        delays or events outside our control. You can follow your order's progress, and its tracking ID once shipped,
        in <Link to="/orders">My Orders</Link>.
      </p>
    ),
  },
  {
    id: "returns",
    title: "Returns and refunds",
    content: (
      <>
        <p>
          Period care products are personal hygiene items. For your safety and the safety of other customers,{" "}
          <strong>opened or used products cannot be returned</strong>.
        </p>
        <p>
          If you receive a damaged, defective or wrong item, please <Link to="/contact">contact us</Link> with your
          order number and photos, and we will arrange a replacement or refund.
        </p>
      </>
    ),
  },
  {
    id: "health",
    title: "Health information",
    content: (
      <p>
        Our blogs, FAQs and product descriptions are for general information only and are not medical advice.
        Herbal-inspired products are not intended to diagnose, treat or prevent any medical condition. If you have
        severe pain, unusually heavy bleeding, an allergic reaction or any health concern, stop using the product and
        consult a doctor.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Our content",
    content: (
      <p>
        The PadKingoo name, logo, product designs, images and website content belong to PadKingoo. You may not copy,
        reproduce or use them for commercial purposes without our written permission.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Using the website responsibly",
    content: (
      <ul>
        <li>Do not misuse the website, attempt to access other people's accounts, or interfere with its security.</li>
        <li>Do not submit false orders, spam or abusive messages through our forms.</li>
        <li>
          Feedback you send us (for example through surveys or the contact form) may be used to improve our products.
        </li>
      </ul>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the extent permitted by law, PadKingoo is not liable for indirect or consequential losses arising from your
        use of the website. Our total liability for any order is limited to the amount you paid for that order. Nothing
        in these terms limits rights you have under consumer protection law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    content: (
      <p>
        These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the competent
        courts in India. We encourage you to contact us first — most issues can be resolved quickly.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. The version on this page, with its "Last updated" date, applies
        to your use of the website and to orders placed after that date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions about these terms? Email {mail} or use our <Link to="/contact">Contact page</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Terms of Use"
      title="Terms & Conditions"
      intro="The simple rules for using the PadKingoo website and ordering from us."
      sections={sections}
    />
  );
}
