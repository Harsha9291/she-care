import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";

import { blogsData } from "../data/blogsData";
import { fetchBlogs } from "../api/blogs";

/** All blogs as cards — API data, or the sample blogs until real ones are published. */
export default function BlogHighlights({ title = "From the PadKingoo Blog", limit }) {
  const [posts, setPosts] = useState(blogsData);

  useEffect(() => {
    let alive = true;
    fetchBlogs().then((r) => alive && setPosts(r.posts));
    return () => {
      alive = false;
    };
  }, []);

  const shown = limit ? posts.slice(0, limit) : posts;

  return (
    <section id="blogs" className="scroll-mt-20 bg-gradient-to-b from-white to-[#F4FAF2] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
              <BookOpen size={14} />
              Learn With Us
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#183D25] sm:text-4xl">{title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#38543D] sm:text-base">
              Honest, practical guides on periods, comfort and herbal care — written to keep you informed every day
              of the month.
            </p>
          </div>
          <Link
            to="/blogs"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1F6B2B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
          >
            <span className="text-white">View all blogs</span>
            <ArrowRight size={16} color="white" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Link to={`/blogs/${post.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-green-50">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#1F6B2B] shadow-sm">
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
                  <h3 className="text-lg font-bold leading-snug text-[#183D25] transition group-hover:text-[#1F6B2B]">
                    {post.title}
                  </h3>
                </Link>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#38543D]">{post.excerpt}</p>
                <Link
                  to={`/blogs/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1F6B2B] transition hover:gap-2.5"
                >
                  Read Full Blog <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
