"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";

type Post = typeof BLOG_POSTS[0];

// Simple markdown-to-JSX renderer (no external dependency)
function MarkdownContent({ content }: { content: string }) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++} className="space-y-2 mb-6 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  const inlineFormat = (text: string) =>
    text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold" style="color:var(--text-primary)">$1</strong>')
      .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 rounded text-xs font-mono" style="background:var(--bg-alt);color:var(--text-primary)">$1</code>');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={key++} className="text-2xl font-black font-display mt-10 mb-4" style={{ color: "var(--text-primary)" }}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3 key={key++} className="text-lg font-bold font-display mt-7 mb-3" style={{ color: "var(--text-primary)" }}>
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
    } else if (/^\d+\.\s/.test(line)) {
      listItems.push(line.replace(/^\d+\.\s/, ""));
    } else {
      flushList();
      elements.push(
        <p key={key++} className="text-base leading-relaxed mb-5"
          style={{ color: "var(--text-secondary)" }}
          dangerouslySetInnerHTML={{ __html: inlineFormat(line) }}
        />
      );
    }
  }
  flushList();
  return <div>{elements}</div>;
}

export default function BlogPostPage({ post, related }: { post: Post; related: Post[] }) {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-0 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, var(--bg) 100%)" }} />

        <div className="container-custom relative z-10 max-w-4xl">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary-600 transition-colors">Blog</Link>
            <span>/</span>
            <span className="truncate max-w-[200px]" style={{ color: "var(--text-secondary)" }}>{post.title}</span>
          </motion.div>

          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="badge mb-5 inline-block">
            {post.category}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-display leading-tight mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            {post.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg leading-relaxed mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            {post.excerpt}
          </motion.p>

          {/* Author + meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center text-white text-sm font-bold shrink-0">
              {post.authorInitials}
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{post.author}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{post.authorRole}</p>
            </div>
            <div className="ml-auto flex items-center gap-4">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{post.date}</span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold border" style={{ background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Color banner */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.95 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.35 }}
          className={`mt-12 h-3 bg-gradient-to-r ${post.color.replace("/20", "")}`}
          style={{ background: `linear-gradient(90deg, ${post.accentColor}, ${post.accentColor}60)` }}
        />
      </section>

      {/* Article body */}
      <section className="py-16" style={{ background: "var(--bg)" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 max-w-5xl">

            {/* Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="min-w-0"
            >
              <div className="prose-like">
                <MarkdownContent content={post.content} />
              </div>

              {/* Author card */}
              <div className="mt-14 p-6 rounded-2xl border flex items-start gap-4"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}>
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-accent-cyan flex items-center justify-center text-white text-lg font-bold shrink-0">
                  {post.authorInitials}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>Written by</p>
                  <p className="text-base font-bold font-display" style={{ color: "var(--text-primary)" }}>{post.author}</p>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{post.authorRole} at Nexelate</p>
                </div>
              </div>

              {/* Nav */}
              <div className="mt-8 flex items-center justify-between">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold transition-colors text-primary-600 dark:text-primary-400 hover:text-primary-700">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  All Articles
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 transition-colors">
                  Work With Us
                </Link>
              </div>
            </motion.article>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* Share */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
                className="p-5 rounded-2xl border"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>About This Article</h3>
                <div className="space-y-2.5">
                  {[
                    { label: "Category", value: post.category },
                    { label: "Read Time", value: post.readTime },
                    { label: "Published", value: post.date },
                    { label: "Author", value: post.author },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-1.5 border-b last:border-b-0" style={{ borderColor: "var(--border)" }}>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</span>
                      <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 }}
                className="p-5 rounded-2xl border"
                style={{ background: `linear-gradient(135deg, ${post.accentColor}10, transparent)`, borderColor: `${post.accentColor}30` }}
              >
                <h3 className="text-sm font-black font-display mb-2" style={{ color: "var(--text-primary)" }}>Need help building?</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>We've shipped 150+ projects. Let's talk about yours.</p>
                <Link href="/contact" className="block w-full py-2.5 rounded-xl text-white text-xs font-bold text-center transition-opacity hover:opacity-90"
                  style={{ background: post.accentColor }}>
                  Get a Free Quote
                </Link>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="py-20" style={{ background: "var(--bg-alt)" }}>
        <div className="container-custom">
          <h2 className="text-2xl font-black font-display mb-8" style={{ color: "var(--text-primary)" }}>
            More <span className="gradient-text">Articles</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((rel, i) => (
              <motion.article
                key={rel.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group rounded-2xl overflow-hidden border transition-all duration-300"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-card)" }}
              >
                <div className={`h-32 bg-gradient-to-br ${rel.color} relative`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute top-3 left-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ background: rel.accentColor }}>
                      {rel.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-bold font-display mb-2 leading-snug group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" style={{ color: "var(--text-primary)" }}>
                    {rel.title}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{rel.readTime}</span>
                    <Link href={`/blog/${rel.slug}`} className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1">
                      Read
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
