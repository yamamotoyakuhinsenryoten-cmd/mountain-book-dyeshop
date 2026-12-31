import fs from "node:fs";
import path from "node:path";

const BLOG_DIR = path.join(process.cwd(), "data", "blog");

export type BlogPost = {
  slug: string;
  date: string;
  created: string;
  updated?: string;
  title: string;
  body: string;
};

/**
 * data/blog/ の「YYYY-MM-DD-名前.md」を新しい順に返す。
 * 日付はファイル名、題名は1行目の「# 題名」から取る。
 * 題名のすぐ下の「作成: 日時」「更新: 日時」は、書いてあれば使う。
 */
export function getBlogPosts(): BlogPost[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.slice(0, -".md".length);
      const date = slug.match(/^\d{4}-\d{2}-\d{2}(?=-)/)?.[0];
      const source = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const heading = source.match(/^\uFEFF?# (.+)\r?\n/);

      if (!date || !heading) {
        throw new Error(
          `data/blog/${file}: ファイル名は「YYYY-MM-DD-名前.md」、1行目は「# 題名」にしてください`,
        );
      }

      const rest = source.slice(heading[0].length);
      const times = rest.match(
        /^(?:作成[:：] *(.+)\r?\n)?(?:更新[:：] *(.+)\r?\n)?/,
      );

      return {
        slug,
        date,
        created: times?.[1]?.trim() ?? date,
        updated: times?.[2]?.trim(),
        title: heading[1].trim(),
        body: rest.slice(times?.[0].length ?? 0),
      };
    })
    .sort((a, b) => b.slug.localeCompare(a.slug));
}
