import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { getBlogPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

// 記事はビルド時にすべて作る。ない記事は404にする
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

async function findPost(params: Props["params"]) {
  const { slug } = await params;
  return getBlogPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  return { title: `${post.title}｜山本薬品染料店` };
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogArticle post={await findPost(params)} />;
}
