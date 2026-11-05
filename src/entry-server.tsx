import { renderToString } from 'react-dom/server';
import App, { getPublicPages } from './App';
export { siteOrigin, structuredData } from './seo';
export const pages = getPublicPages();
export function render(url: string) { return renderToString(<App url={url} />); }
