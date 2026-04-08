import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth";

export async function GET() {
  await requireAdmin();

  const settings = await prisma.siteSetting.findMany({
    orderBy: { key: "asc" },
  });

  return Response.json(settings);
}

export async function PUT(request: Request) {
  await requireAdmin();

  const body = await request.json();
  const { settings } = body as { settings: { key: string; value: string }[] };

  if (!Array.isArray(settings)) {
    return Response.json({ error: "Settings array is required" }, { status: 400 });
  }

  const results = await Promise.all(
    settings.map((s) =>
      prisma.siteSetting.upsert({
        where: { key: s.key },
        update: { value: s.value },
        create: { key: s.key, value: s.value },
      })
    )
  );

  return Response.json(results);
}
