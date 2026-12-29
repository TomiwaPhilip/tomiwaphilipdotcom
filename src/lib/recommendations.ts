/**
 * Loads Recommendations / Endorsements prefilled from environment variables.
 *
 * Supports two simple formats (either or both):
 * 1. Numbered pipe-separated variables (easiest in Vercel / .env.local):
 *    RECOMMENDATION_1="Quote text | Author Name | Role, Organization | https://optional-link"
 *    RECOMMENDATION_2="Quote text | Author Name | Role, Organization"
 *
 * 2. JSON array:
 *    RECOMMENDATIONS_JSON='[{"quote":"...","author":"...","role":"...","org":"...","url":"..."}]'
 */

export interface Recommendation {
  id: string;
  quote: string;
  author: string;
  role: string;
  org?: string;
  url?: string;
}

export function getRecommendations(): Recommendation[] {
  const items: Recommendation[] = [];

  // 1. JSON array format
  const rawJson = process.env.RECOMMENDATIONS_JSON?.trim();
  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed)) {
        parsed.forEach((entry, idx) => {
          if (entry && typeof entry.quote === "string" && typeof entry.author === "string") {
            items.push({
              id: `rec-json-${idx + 1}`,
              quote: entry.quote.trim(),
              author: entry.author.trim(),
              role: typeof entry.role === "string" ? entry.role.trim() : "",
              org: typeof entry.org === "string" ? entry.org.trim() : undefined,
              url: typeof entry.url === "string" ? entry.url.trim() : undefined,
            });
          }
        });
      }
    } catch {
      // Ignore malformed JSON gracefully
    }
  }

  // 2. Numbered RECOMMENDATION_1 .. RECOMMENDATION_20 pipe-delimited format
  for (let i = 1; i <= 20; i++) {
    const val = process.env[`RECOMMENDATION_${i}`]?.trim();
    if (!val) continue;
    const parts = val.split("|").map((s) => s.trim());
    if (parts.length < 2 || !parts[0] || !parts[1]) continue;
    const [quote, author, roleOrOrg = "", maybeOrgOrUrl = "", maybeUrl = ""] = parts;
    const isUrl = (s: string) => /^https?:\/\//i.test(s);
    const org = isUrl(maybeOrgOrUrl) ? undefined : maybeOrgOrUrl || undefined;
    const url = isUrl(maybeOrgOrUrl)
      ? maybeOrgOrUrl
      : isUrl(maybeUrl)
        ? maybeUrl
        : undefined;

    items.push({
      id: `rec-env-${i}`,
      quote,
      author,
      role: roleOrOrg,
      org,
      url,
    });
  }

  return items;
}
