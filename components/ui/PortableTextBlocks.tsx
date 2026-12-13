import type { PortableTextBlock } from "@/lib/catalog";

export function PortableTextBlocks({
  blocks,
  className = "",
}: {
  blocks: PortableTextBlock[];
  className?: string;
}) {
  return (
    <div className={`space-y-4 ${className}`}>
      {blocks.map((block) => {
        const content = block.children.map((span) => (
          <span key={span._key}>{span.text}</span>
        ));

        if (block.style === "h2") {
          return (
            <h2 key={block._key} className="font-display text-2xl text-umber pt-4">
              {content}
            </h2>
          );
        }

        if (block.style === "h3") {
          return (
            <h3 key={block._key} className="font-display text-xl text-umber pt-2">
              {content}
            </h3>
          );
        }

        return (
          <p key={block._key} className="max-w-[68ch] text-base text-umber-muted leading-relaxed">
            {content}
          </p>
        );
      })}
    </div>
  );
}
