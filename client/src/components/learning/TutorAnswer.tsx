import React from 'react';

const formatMath = (input: string): string => {
  let value = input;
  for (let pass = 0; pass < 4; pass += 1) {
    const previous = value;
    value = value
      .replace(/\\(?:d?frac)\{((?:[^{}]|\{[^{}]*\})+)\}\{((?:[^{}]|\{[^{}]*\})+)\}/g, (_match, numerator: string, denominator: string) => `(${formatMath(numerator)})/(${formatMath(denominator)})`)
      .replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\})+)\}/g, (_match, radicand: string) => `√(${formatMath(radicand)})`);
    if (value === previous) break;
  }

  return value
  .replace(/\\(?:left|right|displaystyle|textstyle)\s*/g, '')
  .replace(/\\(?:text|mathrm|mathbf)\{([^{}]*)\}/g, '$1')
  .replace(/\\(?:d?frac)\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
  .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
  .replace(/\\sqrt\s*([a-zA-Z0-9]+)/g, '√($1)')
  .replace(/\\cdot/g, '·')
  .replace(/\\times/g, '×')
  .replace(/\\pm/g, '±')
  .replace(/\\mp/g, '∓')
  .replace(/\\leq?/g, '≤')
  .replace(/\\geq?/g, '≥')
  .replace(/\\neq/g, '≠')
  .replace(/\\infty/g, '∞')
  .replace(/\\pi/g, 'π')
  .replace(/\\theta/g, 'θ')
  .replace(/\\Delta/g, 'Δ')
  .replace(/\\([{}])/g, '$1')
  .replace(/\^\{?([0-9n+-]+)\}?/g, (_match, power: string) => {
    const superscripts: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', n: 'ⁿ' };
    return [...power].map((char) => superscripts[char] || `^${char}`).join('');
  })
  .replace(/\s+/g, ' ')
  .trim();
};

const InlineContent: React.FC<{ text: string }> = ({ text }) => {
  const tokenPattern = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\\(?:d?frac)\{(?:[^{}]|\{[^{}]*\})+\}\{(?:[^{}]|\{[^{}]*\})+\}|\\sqrt\{[^{}]+\}|√(?:\([^()]*\)|[A-Za-z0-9]+)|\b[A-Za-z]\^[0-9]+)/g;
  const parts = text.split(tokenPattern).filter(Boolean);
  return <>{parts.map((part, index) => {
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      return <strong key={index} className="font-semibold text-neutral-50"><InlineContent text={part.slice(2, -2)} /></strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-[0.92em] text-indigo-200">{part.slice(1, -1)}</code>;
    }
    if ((part.startsWith('\\(') && part.endsWith('\\)')) || (part.startsWith('\\[') && part.endsWith('\\]')) || (part.startsWith('$') && part.endsWith('$'))) {
      const isDisplay = part.startsWith('\\[') || part.startsWith('$$');
      const delimiterLength = part.startsWith('$$') || isDisplay ? 2 : 1;
      const math = part.startsWith('$') ? part.slice(delimiterLength, -delimiterLength) : part.slice(delimiterLength, -delimiterLength);
      return <MathExpression key={index} source={math} display={isDisplay} />;
    }
    if (part.startsWith('√') || part.startsWith('\\sqrt{') || part.startsWith('\\frac{') || part.startsWith('\\dfrac{') || /^[A-Za-z]\^\d+$/.test(part)) return <MathExpression key={index} source={part} />;
    return <React.Fragment key={index}>{part}</React.Fragment>;
  })}</>;
};

const MathExpression: React.FC<{ source: string; display?: boolean }> = ({ source, display = false }) => {
  const normalized = formatMath(source);
  const rootPattern = /√(?:\([^()]*\)|[A-Za-z0-9]+)/g;
  const content: React.ReactNode[] = [];
  let cursor = 0;
  let rootIndex = 0;
  for (const match of normalized.matchAll(rootPattern)) {
    const root = match[0];
    const matchIndex = match.index ?? cursor;
    if (matchIndex > cursor) content.push(<React.Fragment key={`text-${cursor}`}>{normalized.slice(cursor, matchIndex)}</React.Fragment>);
    const radicand = root.startsWith('√(') ? root.slice(2, -1) : root.slice(1);
    content.push(
      <span key={`root-${rootIndex++}`} role="math" aria-label={`square root of ${radicand}`} className="mx-0.5 inline-flex items-start align-middle font-mono">
        <span aria-hidden="true" className="relative z-10 -mr-0.5 translate-y-px text-[1.2em] leading-none">√</span>
        <span className="-ml-0.5 border-t border-current px-0.5 pt-px leading-tight">{radicand}</span>
      </span>,
    );
    cursor = matchIndex + root.length;
  }
  if (cursor < normalized.length) content.push(<React.Fragment key="math-tail">{normalized.slice(cursor)}</React.Fragment>);
  return <span className={`${display ? 'my-2 block w-full text-center text-base' : 'mx-0.5 inline-block text-[0.95em]'} rounded bg-indigo-400/10 px-1.5 py-0.5 font-mono text-indigo-100`}>{content}</span>;
};

const isBlockStart = (line: string) => /^(#{1,3}\s|[-*+]\s+|\d+[.)]\s+|>\s*|```|---+$)/.test(line.trim());

export const TutorAnswer: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: React.ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) codeLines.push(lines[index++]);
      index += 1;
      blocks.push(<pre key={blocks.length} className="overflow-x-auto rounded-lg bg-black/35 p-3 text-xs leading-relaxed text-indigo-100"><code>{codeLines.join('\n')}</code></pre>);
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const Heading = heading[1].length === 1 ? 'h3' : 'h4';
      blocks.push(<Heading key={blocks.length} className="pt-1 text-sm font-bold text-white"><InlineContent text={heading[2]} /></Heading>);
      index += 1;
      continue;
    }

    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*+]\s+/.test(lines[index])) items.push(lines[index++].replace(/^\s*[-*+]\s+/, ''));
      blocks.push(<ul key={blocks.length} className="list-disc space-y-1.5 pl-5 marker:text-indigo-300">{items.map((item, itemIndex) => <li key={itemIndex} className="pl-1"><InlineContent text={item} /></li>)}</ul>);
      continue;
    }

    if (/^\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*\d+[.)]\s+/.test(lines[index])) items.push(lines[index++].replace(/^\s*\d+[.)]\s+/, ''));
      blocks.push(<ol key={blocks.length} className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-indigo-300">{items.map((item, itemIndex) => <li key={itemIndex} className="pl-1"><InlineContent text={item} /></li>)}</ol>);
      continue;
    }

    if (/^---+$/.test(line)) {
      blocks.push(<hr key={blocks.length} className="border-neutral-700" />);
      index += 1;
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) paragraph.push(lines[index++].trim());
    blocks.push(<p key={blocks.length}><InlineContent text={paragraph.join(' ')} /></p>);
  }

  return <div className="space-y-3 text-sm leading-7 text-neutral-200">{blocks}</div>;
};
