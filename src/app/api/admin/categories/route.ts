import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";
import { categorySchema } from "@/app/lib/validation";

export async function GET() {
  await requireAdmin();
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return Response.json(categories);
}

export async function POST(request: Request) {
  await requireAdmin();
  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }
  const category = await prisma.category.create({ data: parsed.data });
  return Response.json(category, { status: 201 });
}
