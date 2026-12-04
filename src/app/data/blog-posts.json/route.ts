import blogData from "@/data/blog-posts.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(blogData, {
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
}
