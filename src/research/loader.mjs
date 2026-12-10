import { readFile } from 'node:fs/promises';
import { publications } from './catalog.mjs';
import { citation, renderFigure, renderSimulator } from './render.mjs';

export function researchLoader() {
  return {
    name: 'research-publications',
    async load({ store, parseData, renderMarkdown, config }) {
      store.clear();
      for (const publication of Object.values(publications)) {
        const { metadata, sources, figures, simulator } = publication;
        const id = metadata.slug;
        const fileURL = new URL(`src/content/research/${id}.md`, config.root);
        const original = await readFile(fileURL, 'utf8');
        const body = original.slice(original.indexOf('### Executive summary'));
        const available = new Set(sources.map(source => source.id));
        const rendered = await renderMarkdown(body
          .replace(/^### /gm, '## ')
          .replace(/^\{\{figure:([a-z-]+)\}\}$/gm, (_, key) => renderFigure(key, figures[key], available))
          .replace(/^\{\{interactive:platform-economics\}\}$/gm, () => renderSimulator(simulator))
          .replace(/\[(\d+)(?:[–-](\d+))?\]/g, (_, start, end = start) => {
            const first = Number(start), last = Number(end);
            if (last < first || last - first >= available.size) throw new Error('Invalid research citation range');
            return citation(Array.from({ length: last - first + 1 }, (_, i) => first + i), available);
          }), { fileURL });
        if (/\{\{(?:figure|interactive):/.test(rendered.html)) throw new Error(`Unresolved research token in ${id}`);
        const data = await parseData({ id, data: { publication: metadata.id } });
        store.set({ id, data, body: original, rendered, assetImports: rendered.metadata?.imagePaths });
      }
    },
  };
}
