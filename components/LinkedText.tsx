import Link from 'next/link';
import type { ReactNode } from 'react';

const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

/** Рендерить прості внутрішні лінки виду [текст](/uk/path). */
export default function LinkedText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(LINK_RE);
  let index = 0;

  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <Link
        key={`${match[2]}-${index}`}
        href={match[2]}
        className="font-semibold text-neutral-900 underline underline-offset-2"
      >
        {match[1]}
      </Link>
    );
    last = match.index + match[0].length;
    index += 1;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes.length ? nodes : text;
}
