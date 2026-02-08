
import { prisma } from "@/lib/prisma";

export default async function FetchPosts() {
    try {
      const posts = await prisma.post.findMany();
      console.log("Fetched posts:", posts);
      return posts;
    } catch (e) {
      console.error("Error fetching posts:", e);
      return [];
    }
  }

