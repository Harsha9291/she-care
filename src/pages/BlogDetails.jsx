import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    User,
    CheckCircle2,
} from "lucide-react";
import { fetchBlog } from "../api/blogs";
import Seo, { absoluteUrl, breadcrumbLd } from "../components/Seo";

export default function BlogDetails() {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let alive = true;
        setLoading(true);
        fetchBlog(slug)
            .then((r) => {
                if (!alive) return;
                setPost(r.post);
                setRelatedPosts(r.related);
            })
            .finally(() => alive && setLoading(false));
        return () => {
            alive = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <section className="flex min-h-[65vh] items-center justify-center bg-[#F9FCF8]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1F6B2B] border-r-transparent" />
            </section>
        );
    }

    if (!post) {
        return (
            <section className="min-h-[65vh] bg-[#F9FCF8] py-16">
                <Seo title="Blog post not found" noindex />
                <div className="mx-auto max-w-xl px-4 text-center">
                    <h1 className="text-2xl font-extrabold text-[#183D25] sm:text-3xl">
                        Blog Post Not Found
                    </h1>
                    <p className="mt-2 text-sm text-[#38543D]">
                        The article you are looking for may have moved or does not exist.
                    </p>
                    <Link
                        to="/blogs"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F6B2B] px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                    >
                        <ArrowLeft size={16} />
                        <span>Back to All Blogs</span>
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <article className="min-h-screen bg-gradient-to-b from-[#F4FAF2] via-white to-[#F9FCF8] py-10 sm:py-14">
            <Seo
                title={post.metaTitle || post.title}
                description={post.metaDescription || post.excerpt}
                image={post.image}
                type="article"
                jsonLd={[
                    {
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        headline: post.title,
                        description: post.metaDescription || post.excerpt,
                        image: [absoluteUrl(post.image)],
                        ...(!Number.isNaN(new Date(post.date).getTime()) && {
                            datePublished: new Date(post.date).toISOString(),
                        }),
                        author: { "@type": "Organization", name: post.author || "PadKingoo" },
                        publisher: {
                            "@type": "Organization",
                            name: "PadKingoo",
                            logo: { "@type": "ImageObject", url: absoluteUrl("/logo-512.png") },
                        },
                        mainEntityOfPage: absoluteUrl(`/blogs/${post.slug}`),
                        articleSection: post.category,
                        ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
                    },
                    breadcrumbLd([
                        { name: "Home", path: "/" },
                        { name: "Blogs", path: "/blogs" },
                        { name: post.title, path: `/blogs/${post.slug}` },
                    ]),
                ]}
            />
            <div className="mx-auto max-w-[960px] px-4 sm:px-6">
                {/* Back Link */}
                <Link
                    to="/blogs"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1F6B2B] transition hover:gap-2.5"
                >
                    <ArrowLeft size={16} />
                    <span>Back to Blogs</span>
                </Link>

                {/* Article Header */}
                <header className="mt-6">
                    <span className="inline-block rounded-full bg-green-100 px-3.5 py-1 text-xs font-bold text-[#1F6B2B]">
                        {post.category}
                    </span>

                    <h1 className="mt-4 text-2xl font-extrabold leading-tight text-[#183D25] sm:text-4xl lg:text-[42px]">
                        {post.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-green-100 pb-6 text-xs font-medium text-[#38543D] sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={15} className="text-green-700" />
                            {post.author}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={15} className="text-green-700" />
                            {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={15} className="text-green-700" />
                            {post.readTime}
                        </span>
                    </div>
                </header>

                {/* Cover Image */}
                <div className="mt-7 overflow-hidden rounded-2xl border border-green-100 bg-green-50 shadow-sm">
                    <img
                        src={post.image}
                        alt={post.title}
                        fetchPriority="high"
                        decoding="async"
                        className="max-h-[460px] w-full object-cover"
                    />
                </div>

                {/* Article Body */}
                {post.contentHtml ? (
                    // HTML comes from the admin editor and is sanitized by the backend
                    <div
                        className="blog-content mt-8 text-base leading-relaxed text-[#29442E]"
                        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                    />
                ) : (
                    <div className="mt-8 space-y-5 text-base leading-relaxed text-[#29442E]">
                        {(post.content || []).map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                )}

                {/* Key Takeaways Box */}
                {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                    <div className="mt-9 rounded-2xl border border-green-200 bg-[#F2FBF0] p-6">
                        <h2 className="text-base font-extrabold text-[#183D25] sm:text-lg">
                            Key Takeaways
                        </h2>
                        <ul className="mt-3 space-y-2.5">
                            {post.keyTakeaways.map((point, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#29442E]"
                                >
                                    <CheckCircle2
                                        size={17}
                                        className="mt-0.5 shrink-0 text-[#1F6B2B]"
                                    />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Related Blogs */}
                {relatedPosts.length > 0 && (
                <section className="mt-14 border-t border-green-100 pt-10">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-extrabold text-[#183D25] sm:text-2xl">
                            More From Our Blogs
                        </h2>
                        <Link
                            to="/blogs"
                            className="text-xs font-bold text-[#1F6B2B] hover:underline sm:text-sm"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="mt-6 grid gap-5 sm:grid-cols-3">
                        {relatedPosts.map((item) => (
                            <Link
                                key={item.id}
                                to={`/blogs/${item.slug}`}
                                className="group flex flex-col justify-between rounded-xl border border-green-100 bg-white p-4 shadow-sm transition hover:border-green-300 hover:shadow-md"
                            >
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-wide text-green-700">
                                        {item.category}
                                    </span>
                                    <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#183D25] transition group-hover:text-[#1F6B2B]">
                                        {item.title}
                                    </h3>
                                </div>
                                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1F6B2B]">
                                    Read more <ArrowRight size={13} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
                )}
            </div>
        </article>
    );
}