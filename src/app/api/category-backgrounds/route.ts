import { getCategoryBackgroundsFromDb } from "@/lib/db";
import { DEFAULT_CATEGORY_BACKGROUNDS } from "@/lib/categoryBackgrounds";

export async function GET() {
  try {
    const rows = await getCategoryBackgroundsFromDb();
    const backgrounds: Record<string, string> = {
      ...DEFAULT_CATEGORY_BACKGROUNDS,
    };
    for (const row of rows) {
      if (row.name && row.defaultBackground) {
        backgrounds[row.name] = row.defaultBackground;
      }
    }
    return Response.json(
      { ok: true, backgrounds },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    return Response.json(
      {
        ok: true,
        fallback: true,
        backgrounds: DEFAULT_CATEGORY_BACKGROUNDS,
        warning:
          err instanceof Error
            ? err.message
            : "Database unavailable; serving default category backgrounds.",
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}

