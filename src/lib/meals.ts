import fs from "fs";
import path from "path";
import matter from "gray-matter";

const mealsDirectory = path.join(process.cwd(), "content/meals");

function normalizeSlug(slug: string): string {
  return slug.trim().replace(/\s+/g, "-").toLowerCase();
}

function getField(data: Record<string, unknown>, key: string): string {
  const lowerKey = key.toLowerCase();
  for (const [k, v] of Object.entries(data)) {
    if (k.toLowerCase() !== lowerKey) continue;
    if (typeof v === "string") return v.trim();
    if (v instanceof Date && !Number.isNaN(v.getTime())) {
      return v.toISOString().slice(0, 10);
    }
  }
  return "";
}

function extractNote(rawContent: string): string {
  return rawContent
    .replace(/^\s*!\[[^\]]*\]\([^)]+\)\s*/gm, "")
    .replace(/^\s*<img\b[^>]*>\s*/gim, "")
    .replace(/<\/?small>/gi, "")
    .trim();
}

export interface MealItem {
  slug: string;
  title: string;
  date: string;
  thumbnail: string;
  note: string;
}

/**
 * Get all meals sorted by date (newest first).
 */
export function getAllMeals(): MealItem[] {
  if (!fs.existsSync(mealsDirectory)) return [];

  const fileNames = fs.readdirSync(mealsDirectory);

  const meals = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const filenameSlug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(mealsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug: normalizeSlug(getField(data, "slug") || filenameSlug),
        title: getField(data, "title") || filenameSlug,
        date: getField(data, "date"),
        thumbnail:
          getField(data, "thumbnail") || `/images/meals/${filenameSlug}.jpg`,
        note: extractNote(content),
      };
    });

  return meals.sort((a, b) => (a.date < b.date ? 1 : -1));
}
