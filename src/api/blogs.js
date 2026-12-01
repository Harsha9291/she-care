import { noTokenGetRequest } from "../Helpers/index";
import { blogsData } from "../data/blogsData";
import { imgUrl } from "./shop";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "";

// Editor images saved as "/uploads/..." must load from the API host
const fixHtml = (html = "") => html.replace(/(src=["'])\/uploads\//g, `$1${API_URL}/uploads/`);

// Map an API blog to the shape the blog pages render (same shape as blogsData)
const normalize = (b) => ({
  id: b._id,
  slug: b.slug,
  title: b.title,
  excerpt: b.excerpt || "",
  category: b.category || "Blog",
  author: b.author || "PadKingoo Team",
  date: fmtDate(b.publishedAt || b.createdAt),
  readTime: `${b.readTime || 1} min read`,
  image: imgUrl(b.coverImage) || blogsData[0].image,
  contentHtml: b.content ? fixHtml(b.content) : "",
  keyTakeaways: b.keyTakeaways || [],
  tags: b.tags || [],
  metaTitle: b.metaTitle,
  metaDescription: b.metaDescription,
});

const uniqueCategories = (posts) => [...new Set(posts.map((p) => p.category).filter(Boolean))];

/**
 * Published blogs from the API. Until at least one blog is published
 * (or if the API is unreachable) the built-in sample blogs are shown.
 */
export const fetchBlogs = async () => {
  try {
    const res = await noTokenGetRequest("blogs");
    const posts = (res.data?.data || []).map(normalize);
    if (posts.length) return { posts, categories: uniqueCategories(posts), fallback: false };
  } catch {
    // fall through to samples
  }
  return { posts: blogsData, categories: uniqueCategories(blogsData), fallback: true };
};

export const fetchBlog = async (slug) => {
  try {
    const res = await noTokenGetRequest(`blogs/${encodeURIComponent(slug)}`);
    return { post: normalize(res.data.data), related: (res.data.related || []).map(normalize) };
  } catch {
    const post = blogsData.find((b) => b.slug === slug);
    if (!post) return { post: null, related: [] };
    return { post, related: blogsData.filter((b) => b.slug !== slug).slice(0, 3) };
  }
};
