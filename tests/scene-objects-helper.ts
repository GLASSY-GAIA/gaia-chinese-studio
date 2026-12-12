import { JSDOM } from "jsdom";
import { isSurfaceKey } from "@/data/story/surfaces";

const SHAPES = "rect,path,circle,ellipse,polygon,polyline,line,text";
const SKIP = '[data-prop-id],[data-testid="hotspot"],[data-testid="hotspot-npc"],[data-slot],[data-testid="npc-character"],[data-npc-figure],[data-decor],[data-contact-shadow],[data-warm-light],defs,filter,linearGradient,radialGradient,clipPath,mask,pattern,symbol,style,[data-testid="scene-surface"]';
const GENERIC = new Set(["wall", "floor", "ground", "sky", "street", "ceiling"]);

/** Every visible shape of a rendered stage that a click would not name correctly (see scene-objects.test.ts). */
export function untaggedShapes(html: string): string[] {
  const doc = new JSDOM(`<body>${html}</body>`).window.document;
  const bad: string[] = [];
  for (const el of doc.querySelectorAll(SHAPES)) {
    if (el.closest(SKIP)) continue;
    const fill = el.getAttribute("fill");
    const stroke = el.getAttribute("stroke");
    if ((fill === "transparent" || fill === "none") && (!stroke || stroke === "none")) continue;
    if (el.getAttribute("opacity") === "0" || el.getAttribute("pointer-events") === "none") continue;
    const tag = el.closest("[data-surface]");
    const key = tag?.getAttribute("data-surface");
    const what = el.outerHTML.replace(/<\/?[a-z]+[^>]*>$/, "").slice(0, 120);
    if (!tag) bad.push(`untagged: ${what}`);
    else if (!isSurfaceKey(key)) bad.push(`unknown surface "${key}": ${what}`);
    else if (GENERIC.has(key!) && tag !== el && !tag.hasAttribute("data-plane")) bad.push(`"${key}" on a group holding: ${what}`);
  }
  return bad;
}

