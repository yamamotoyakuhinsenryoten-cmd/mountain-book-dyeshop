import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import type { BlogPost } from "@/lib/blog";
import { getMediaUrl } from "@/lib/media";

type Props = { post: BlogPost };

export default function BlogArticle({ post }: Props) {
  return (
    <main className="w-full max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-xs text-gray-500 mb-8">
        作成 {post.created}
        {post.updated && `　更新 ${post.updated}`}
      </p>

      <div className="back-link">
        <Link href="/blog">← Blog</Link>
      </div>

      <Markdown
        components={{
          h2: ({ children }) => (
            <h2 className="text-xl font-bold mt-12 mb-4">{children}</h2>
          ),
          // 原稿の文の途中の改行をそのまま出す
          p: ({ children }) => (
            <p className="mb-6 leading-loose whitespace-pre-line">{children}</p>
          ),
          // /blog-images/ は public の画像、それ以外はログの写真
          img: ({ src, alt, title }) =>
            typeof src === "string" ? (
              <span className="block my-8">
                <Image
                  src={src.startsWith("/blog-images/") ? src : getMediaUrl(src)}
                  alt={alt ?? ""}
                  width={800}
                  height={600}
                  loading="eager"
                  className="h-auto w-auto max-w-full max-h-[600px]"
                />
                {title && (
                  <span className="block mt-2 text-sm text-gray-500">
                    {title}
                  </span>
                )}
              </span>
            ) : null,
        }}
      >
        {post.body}
      </Markdown>

      <div className="mt-12">
        <Link
          href="/logs"
          className="inline-block border border-neutral-900 px-4 py-2 text-sm hover:bg-neutral-900 hover:text-white transition"
        >
          Logsを見る
        </Link>
      </div>

      <div className="back-link mt-12">
        <Link href="/blog">← Blog</Link>
      </div>
    </main>
  );
}
