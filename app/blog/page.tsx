import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "Blog｜山本薬品染料店" };

export default function BlogPage() {
  return (
    <main className="w-full max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <div className="back-link">
        <Link href="/">← Top</Link>
      </div>
      <div className="space-y-3">
        {getBlogPosts().map((post) => (
          <div key={post.slug} className="flex items-center gap-4">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            <span className="text-sm text-gray-500">{post.date}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
