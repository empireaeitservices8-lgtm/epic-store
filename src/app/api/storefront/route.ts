import { getStorefrontDataFromDb } from "@/lib/db";

export async function GET() {
  try {
    const data = await getStorefrontDataFromDb();
    return Response.json(
      { ok: true, ...data },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    return Response.json(
      {
        ok: false,
        products: [],
        categories: [],
        collections: [],
        error:
          err instanceof Error
            ? err.message
            : "Failed to load storefront data from database.",
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store, max-age=0" },
      }
    );
  }
}

