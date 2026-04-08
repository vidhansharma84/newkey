import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET() {
  await requireAdmin();

  const pages = await prisma.page.findMany({
    orderBy: { createdAt: "desc" },
  });

  return Response.json(pages);
}

export async function POST(request: Request) {
  await requireAdmin();

  const body = await request.json();
  const { title, slug, content, isActive } = body;

  if (!title || !slug || !content) {
    return Response.json({ error: "Title, slug, and content are required" }, { status: 400 });
  }

  const page = await prisma.page.create({
    data: {
      title,
      slug,
      content,
      isActive: isActive ?? true,
    },
  });

  return Response.json(page, { status: 201 });
}
