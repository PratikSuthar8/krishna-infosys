import blogData from "@/data/blog-posts.json";
import { getPublishedPosts } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      ...blogData,
      posts: getPublishedPosts(),
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}
