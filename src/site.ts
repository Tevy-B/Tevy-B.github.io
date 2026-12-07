import { getCollection } from 'astro:content';

export const name = 'Tevy Bong';
export const email = 'sethatevy98@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/tevy-bong-a68019180/';
export const resume = '/docs/Tevy-Bong-Product-Management-Resume.pdf';
export const github = 'https://github.com/Tevy-B';

export const getWork = async (archived = false) =>
  (await getCollection('work', ({ data }) => data.archived === archived)).sort((a, b) => a.data.order - b.data.order);
