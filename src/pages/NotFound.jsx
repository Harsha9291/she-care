import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-gradient-to-b from-[#F4FAF2] to-white px-4 py-16">
      <div className="max-w-md text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-[#1F6B2B]">
          <Leaf size={30} />
        </span>
        <h1 className="mt-5 text-4xl font-extrabold text-[#183D25]">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#38543D]">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full bg-[#1F6B2B] px-6 py-3 text-sm font-bold text-white">
            <span className="text-white">Go to home</span>
          </Link>
          <Link
            to="/products"
            className="rounded-full border-2 border-[#1F6B2B] px-6 py-3 text-sm font-bold text-[#1F6B2B]"
          >
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
