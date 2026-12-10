import metadata from './001/metadata.json' with { type: 'json' };
import sources from './001/sources.json' with { type: 'json' };
import figures from './001/figures.json' with { type: 'json' };
import simulator from './001/simulator.json' with { type: 'json' };

export const publications = { [metadata.id]: { metadata, sources, figures, simulator } };
export const previewEnabled = () => process.env.RESEARCH_PREVIEW === '1';

export const isPublished = ({ status }) => status === 'published';
