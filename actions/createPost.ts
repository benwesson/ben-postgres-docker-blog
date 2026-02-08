import { prisma } from "@/lib/prisma";
import { authClient } from "@/lib/auth-client";
import { z } from "zod";
const validationSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(255, "Title must be less than 255 characters"),
  content: z
    .string()
    .min(1, "Content is required")
    .max(255, "Content must be less than 255 characters"),
});

export default async function CreatePost(title: unknown, content: unknown) {
  const { data: session } = await authClient.getSession();
  if (!session || !session.user) {
    console.error("No user session found. Please log in.");
    // Handle the case where there is no session, e.g., return an error or redirect to login
    return null;
  }

  const validationResult = validationSchema.safeParse({ title, content });
  if (!validationResult.success) {
    console.error("Validation errors:", validationResult.error.format());
    return null;
  }
  const { title: validTitle, content: validContent } = validationResult.data;
  try {
    const newPost = await prisma.post.create({
      data: {
        title: validTitle,
        content: validContent,
        authorId: session.user.id, // Replace with a valid user ID
      },
    });
    console.log("Created new post:", newPost);
    return newPost;
  } catch (e) {
    console.error("Error creating post:", e);
    return null;
  }
}
