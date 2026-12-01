import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight, Leaf, X } from "lucide-react";
import { blogsData } from "../data/blogsData";
import { fetchBlogs } from "../api/blogs";

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  // Start with the samples so the page never flashes empty; swap in API data when it arrives
  const [posts, setPosts] = useState(blogsData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchBlogs()
      .then((r) => alive && setPosts(r.posts))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(posts.map((p) => p.category).filter(Boolean))],
    [posts]
  );

  const filteredBlogs = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchTerm]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#F4FAF2] via-white to-[#F9FCF8] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
            <Leaf size={14} />
            <span>PadKingoo Blogs</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#183D25] sm:text-4xl lg:text-5xl">
            Guides, Stories &amp; Herbal Care Insights
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#38543D] sm:text-base">
            Practical period education, daily comfort tips, and herbal care
            articles written to keep you informed every day of the month.
          </p>
        </div>

        {/* Search + Category Filter */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-green-100 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#1F6B2B] text-white shadow-sm"
                      : "bg-green-50 text-[#183D25] hover:bg-green-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-700"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-green-200 bg-green-50/50 py-2 pl-10 pr-9 text-sm text-[#183D25] outline-none transition focus:border-green-600 focus:bg-white"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear blog search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-700 hover:text-green-950"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[400px] animate-pulse rounded-2xl bg-green-50" />
            ))}
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  to={`/blogs/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-green-50"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#1F6B2B] shadow-sm backdrop-blur-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-4 text-xs font-medium text-green-800/75">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={13} />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <Link to={`/blogs/${post.slug}`} className="mt-3 block">
                    <h2 className="text-lg font-bold leading-snug text-[#183D25] transition group-hover:text-[#1F6B2B]">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#38543D]">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blogs/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1F6B2B] transition hover:gap-2.5"
                  >
                    <span>Read Full Blog</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-green-100 bg-white px-6 py-14 text-center">
            <p className="text-base font-bold text-[#183D25]">
              No blog posts matched your filter
            </p>
            <p className="mt-1 text-sm text-[#38543D]">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchTerm("");
              }}
              className="mt-5 rounded-full bg-[#1F6B2B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-green-800"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}