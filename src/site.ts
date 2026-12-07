import { getCollection } from 'astro:content';

export const name = 'Tevy Bong';
export const email = 'sethatevy98@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/tevy-bong-a68019180/';
export const resume = '/docs/Tevy-Bong-Product-Management-Resume.pdf';
export const github = 'https://github.com/Tevy-B';

export const getWork = async (archived = false) =>
  (await getCollection('work', ({ data }) => !data.lab && data.archived === archived)).sort((a, b) => a.data.order - b.data.order);

export const getPublishedArticles = async () =>
  (await getCollection('articles', ({ data }) => data.status === 'published'))
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());

export const getLabWork = async () =>
  (await getCollection('work', ({ data }) => data.lab))
    .sort((a, b) => a.data.order - b.data.order);
