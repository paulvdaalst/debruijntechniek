/**
 * true bij de livegangversie (`npm run build:live`, zet LIVE=1).
 * Alleen dan mag Google de site indexeren. Previews (Netlify, claude.ai) blijven op noindex.
 */
export const live = process.env.LIVE === '1';
