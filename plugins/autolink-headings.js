import Slugger from "github-slugger";

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const LINK_CLASSES = [
  "after:text-muted-foreground",
  "static",
  "[font-weight:inherit]",
  "[color:inherit]",
  "before:content-none",
  "after:ml-1",
  "after:hidden",
  "after:text-base",
  "after:content-['#']",
  "hover:underline",
  "hover:after:inline-block",
  "hover:after:no-underline",
];

export function autolinkHeadings() {
  return () => {
    const slugger = new Slugger();

    return {
      name: "autolink-headings",
      element: {
        filter: HEADING_TAGS,
        visit(node, ctx) {
          const existingId = node.properties?.id;
          const slug =
            typeof existingId === "string"
              ? existingId
              : slugger.slug(ctx.textContent(node));

          ctx.setProperty(node, "id", slug);
          ctx.setField(node, "children", [
            {
              type: "element",
              tagName: "a",
              properties: {
                href: `#${slug}`,
                ariaLabel: "Link to section",
                className: LINK_CLASSES,
              },
              children: node.children ?? [],
            },
          ]);
        },
      },
    };
  };
}
