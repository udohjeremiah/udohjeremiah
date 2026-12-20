import { gemoji } from "gemoji";

const IGNORED_TAGS = new Set(["title", "script", "style", "svg", "math"]);
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

const emojiDescriptions = new Map();
for (const { emoji, description } of gemoji) {
  emojiDescriptions.set(emoji, description);
  const withoutVariationSelector = emoji.replace(/\uFE0F/g, "");
  if (!emojiDescriptions.has(withoutVariationSelector)) {
    emojiDescriptions.set(withoutVariationSelector, description);
  }
}

function getDescription(segment) {
  return (
    emojiDescriptions.get(segment) ??
    emojiDescriptions.get(segment.replace(/\uFE0F/g, ""))
  );
}

export function accessibleEmojis() {
  return {
    name: "accessible-emojis",
    text(node, ctx) {
      let ancestor = ctx.parent(node);
      while (ancestor) {
        if (ancestor.type === "element" && IGNORED_TAGS.has(ancestor.tagName)) {
          return;
        }
        ancestor = ctx.parent(ancestor);
      }

      const parts = [];
      let buffer = "";

      for (const { segment } of segmenter.segment(node.value)) {
        const description = getDescription(segment);
        if (!description) {
          buffer += segment;
          continue;
        }
        if (buffer) {
          parts.push({ type: "text", value: buffer });
          buffer = "";
        }
        parts.push({
          type: "element",
          tagName: "span",
          properties: {
            role: "img",
            ariaLabel: description,
          },
          children: [{ type: "text", value: segment }],
        });
      }

      if (parts.length === 0) return;
      if (buffer) parts.push({ type: "text", value: buffer });
      ctx.replaceNode(node, parts);
    },
  };
}
