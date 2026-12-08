export const MAIL = "mailto:chindhru@gmail.com?subject=RapidEye%20%E2%80%94%20pages.dev%20copy%20and%20recording%20check";
export const REPO = "https://github.com/dhruvpaleja/rapideye-preflight";
export const CHECKED = "2026-12-08";

// Every RapidEye link two plain web searches returned on 8 Dec 2026.
// Zero of them were on rapideyeinspections.com.
export const SEARCHES = [
  {
    q: "“Can AI Replace Vacation Rental Property Inspectors” RapidEye",
    hits: [
      ["AI + Operations", "/blog/can-ai-replace-vacation-rental-property-inspectors/"],
      ["RapidEye just launched early access", "/"],
      ["How to Automate Property Inspections at 200+ Vacation Rentals", "/blog/how-to-automate-property-inspections-200-vacation-rentals/"],
      ["How to Automate Vacation Rental Quality Assurance in 2026", "/blog/how-to-automate-vacation-rental-quality-assurance-2026/"],
    ],
  },
  {
    q: "rapideye wear and tear vs damage tool vacation rental",
    hits: [
      ["Vacation Rental Wear and Tear vs. Damage: What You Can Actually Charge For", "/tools/wear-and-tear-vs-damage/"],
      ["Cross-Industry Analysis", "/blog/car-rental-damage-detection-vs-vacation-rentals/"],
      ["Carpet and Flooring Damage in Short-Term Rentals", "/blog/carpet-flooring-damage-short-term-rentals-claims/"],
      ["Finishes & materials", "/blog/wear-and-tear-vs-damage-luxury-vacation-rental-finishes/"],
      ["The Hidden Cost of Missed Damage in Short-Term Rentals", "/blog/hidden-cost-missed-damage-short-term-rentals/"],
      ["vacation rental damage claims glossary", "/blog/vacation-rental-damage-claims-glossary/"],
      ["What is RapidEye? AI Damage Detection for Short-Term Rentals", "/blog/what-is-rapideye-ai-damage-detection-str/"],
      ["Outdoor Amenity Damage in Vacation Rentals", "/blog/outdoor-amenity-damage-vacation-rental-pools-hot-tubs-grills/"],
    ],
  },
];

export const HEADERS = [
  ["Answers with", "200 OK", "200 OK"],
  ["Robots meta", "index, follow", "index, follow"],
  ["robots.txt", "Allow: /  (the same file)", "Allow: /"],
  ["Canonical tag", "points to rapideyeinspections.com", "points to itself"],
  ["Shows up in the searches above", "12 of 12 RapidEye links", "0 of 12"],
];

export const FIX_CODE = `// functions/_middleware.js  (Cloudflare Pages)
const CANONICAL = "https://rapideyeinspections.com";
const MIRRORS = new Set(["rapideye-seo-tools.pages.dev"]);

export function redirectFor(requestUrl) {
  const url = new URL(requestUrl);
  if (!MIRRORS.has(url.hostname)) return null;   // previews stay up
  return CANONICAL + url.pathname + url.search;
}

export async function onRequest(context) {
  const to = redirectFor(context.request.url);
  if (to) return Response.redirect(to, 301);
  return context.next();
}`;

export const TEST_OUT = `$ npm test
✔ mirror paths go to the same path on the real domain
✔ real domain and preview deploys are left alone
✔ onRequest answers 301 on the mirror and passes through elsewhere
ℹ pass 3  ℹ fail 0

# after deploy, this one line should say 301:
$ curl -sI https://rapideye-seo-tools.pages.dev/blog/ | head -1`;

export const ROLE = [
  ["Customers who record on a phone", "The checker on this page turns your own recording guide into feedback a cleaner gets before the video uploads. Fewer re-records, fewer tickets."],
  ["Debugging what customers can't see", "The pages.dev copy showed up because I read your site the way a search engine does. Four years of SEO work taught me to look there first."],
  ["Engineering, not just answering", "Five years building for the web, from front end to back end. I built the Jyotish app at Soul Yatri, used by 5,000 astrologers."],
  ["Writing people can follow", "Your docs are already clear. I'd keep them that way, and turn the questions customers ask into fixes in the product."],
  ["Remote from Mumbai", "I can overlap with US mornings and can join immediately."],
];
