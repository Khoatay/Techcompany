import { getCollection, type CollectionKey } from 'astro:content';

export const catalog = async <T extends CollectionKey>(collection: T) =>
  (await getCollection(collection)).sort((a, b) => a.data.order - b.data.order);

export const publishedProducts = async () =>
  (await catalog('products')).filter(({ data }) => !data.draft);

const photos = import.meta.glob<ImageMetadata>('../assets/photos/*.webp', { eager: true, import: 'default' });

export function illustration(file: string) {
  const name = file.replace(/\.(svg|webp)$/, '');
  const asset = photos[`../assets/photos/${name}.webp`];
  if (!asset) throw new Error(`Missing illustration photo: ${file}`);
  return asset;
}
