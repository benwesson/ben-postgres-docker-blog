  import { prisma } from "@/lib/prisma";

  export default async function FetchUsers() {
    try {
      const users = await prisma.user.findMany({
        include: {
          posts: true,
        },
      });
      console.log("Fetched users:", users);
      return users;
    } catch (e) {
      console.error("Error fetching users:", e);
      return [];
    }
  }
