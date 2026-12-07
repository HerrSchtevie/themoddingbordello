import fs from 'fs';
import path from 'path';
import { VersionBlock } from '@/types/changelog';
import { renderMarkdown } from './markdown';

// Matches h1 headings like "# JOJ 6.1.2 (WORK IN PROGRESS)" or "# JOJ 6.1.1 (Updated - 04.05.2026)"
// Captures: full label after "# ", and the version number (with a suffix such as "-Beta" if present).
// The prefix is lazy so the FIRST x.y.z is taken: the date "04.05.2026" also looks like one, and a
// greedy match made two releases on the same day share a key, so one dropdown opened both.
const VERSION_HEADING_RE = /^# (.+? (\d+\.\d+\.\d+(?:-[A-Za-z0-9.]+)?).*)$/;

export function parseVersionBlocks(raw: string): { preamble: string; blocks: { version: string; label: string; rawMarkdown: string }[] } {
  const lines = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const blocks: { version: string; label: string; rawMarkdown: string }[] = [];
  let preamble = '';
  let currentVersion: string | null = null;
  let currentLabel = '';
  let currentLines: string[] = [];

  for (const line of lines) {
    const match = line.match(VERSION_HEADING_RE);
    if (match) {
      if (currentVersion) {
        blocks.push({ version: currentVersion, label: currentLabel, rawMarkdown: currentLines.join('\n') });
      } else {
        preamble = currentLines.join('\n').trim();
      }
      currentLabel = match[1];
      currentVersion = match[2];
      currentLines = [line];
    } else {
      currentLines.push(line);
    }
  }

  if (currentVersion) {
    blocks.push({ version: currentVersion, label: currentLabel, rawMarkdown: currentLines.join('\n') });
  }

  // The version is the block's key for expand/collapse and its anchor id, so it must be unique.
  const seen = new Map<string, number>();
  for (const block of blocks) {
    const count = (seen.get(block.version) ?? 0) + 1;
    seen.set(block.version, count);
    if (count > 1) block.version = `${block.version}-${count}`;
  }

  return { preamble, blocks };
}

export async function loadChangelog(filePath: string): Promise<{ preambleHtml: string; versions: VersionBlock[] }> {
  const fullPath = path.join(process.cwd(), filePath);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  const { preamble, blocks } = parseVersionBlocks(raw);

  const preambleHtml = preamble ? await renderMarkdown(preamble) : '';

  const versions: VersionBlock[] = await Promise.all(
    blocks.map(async (block, index) => ({
      version: block.version,
      label: block.label,
      rawMarkdown: block.rawMarkdown,
      html: await renderMarkdown(block.rawMarkdown),
      isLatest: index === 0,
    }))
  );

  return { preambleHtml, versions };
}
