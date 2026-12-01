import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import { SUPPORT_EMAIL } from "../data/site";

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const sections = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <p>
        PadKingoo ("we", "us", "our") offers herbal-inspired period care products through this website. This
        policy explains what personal information we collect when you use the website, why we collect it, and the
        choices you have. By using the website you agree to this policy.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>We only collect information you give us or that is needed to run the website:</p>
        <ul>
          <li>
            <strong>Account details</strong> — your email address (used to log in with a one-time password), name,
            phone number and, if you choose, your gender.
          </li>
          <li>
            <strong>Order details</strong> — delivery address, phone number, the products you order, order notes and
            order history. We save your last delivery address so checkout is faster next time.
          </li>
          <li>
            <strong>Survey responses</strong> — if you fill in our customer survey: your age group, the period
            products and brands you use, your feedback, and your name, email and phone.
          </li>
          <li>
            <strong>Messages to us</strong> — what you write in the Contact Us form, with your name, email, phone and
            order number if you add them.
          </li>
          <li>
            <strong>Technical information</strong> — your IP address and browser type when you submit the survey or
            contact form, used to prevent spam and abuse.
          </li>
        </ul>
        <p>
          We do not collect payment card details. Orders are currently paid by cash on delivery.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    content: (
      <ul>
        <li>
          <strong>Login cookie</strong> — keeps you signed in for up to 30 days. It is removed when you log out.
        </li>
        <li>
          <strong>Cart</strong> — the items in your cart are stored in your own browser (local storage), not on our
          servers, until you place an order.
        </li>
        <li>We do not use advertising or third-party tracking cookies.</li>
      </ul>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    content: (
      <ul>
        <li>To create and secure your account and send you login codes</li>
        <li>To process, deliver and support your orders, and contact you about them</li>
        <li>To reply to your questions and feedback</li>
        <li>To understand what customers need and improve our products, using survey responses</li>
        <li>To keep the website safe and prevent fraud and spam</li>
        <li>To meet our legal and tax obligations</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    content: (
      <>
        <p>
          <strong>We do not sell your personal information.</strong> We only share it when needed to run the
          service:
        </p>
        <ul>
          <li>
            <strong>Service providers</strong> who host our website and database and deliver our emails, under
            confidentiality obligations.
          </li>
          <li>
            <strong>Delivery partners</strong> — your name, phone number and delivery address, so they can deliver your
            order.
          </li>
          <li>
            <strong>Authorities</strong>, when the law requires it or to protect the rights and safety of our customers
            and business.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    content: (
      <p>
        We keep your account information while your account is active. Order records are kept for as long as needed
        for delivery, customer support and legal or tax requirements. Survey responses and contact messages are kept
        only as long as they are useful for the purpose they were collected for. When we no longer need information, we
        delete or anonymise it.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    content: (
      <p>
        We use reasonable technical and organisational measures to protect your information, including secure login
        with one-time codes and restricting admin access to authorised team members. No method of transmission or
        storage is completely secure, so we cannot guarantee absolute security — please keep access to your email
        account safe.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>
          Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you can ask us to:
        </p>
        <ul>
          <li>tell you what personal information we hold about you</li>
          <li>correct or update inaccurate information — you can also edit your profile yourself</li>
          <li>delete your information, unless we must keep it by law (for example, order records)</li>
          <li>withdraw consent you have given us</li>
        </ul>
        <p>Email us at {mail} and we will respond within a reasonable time.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Young users",
    content: (
      <p>
        Periods can begin at a young age and our blogs are written to be helpful for everyone. If you are under 18,
        please create an account, place orders or fill in surveys only with the consent of a parent or guardian.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy from time to time. The "Last updated" date at the top shows when it last changed. If
        we make important changes, we will let you know on the website.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        For any privacy question or request, email {mail} or use our <Link to="/contact">Contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Your Privacy"
      title="Privacy Policy"
      intro="Your privacy matters to us. Here's exactly what we collect, why, and how you stay in control."
      sections={sections}
    />
  );
}
