import { type CollectionEntry, getCollection } from 'astro:content';
import { sitePages } from '../config/navigation';
import { absoluteUrl } from '../config/siteMeta';

type BlogPost = CollectionEntry<'blog'>;

/** Every post, newest first. */
export const getPosts = async () =>
	(await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const blogPostPath = (post: BlogPost) => `${sitePages.blog.href}/${post.id}`;

export const blogPostUrl = (post: BlogPost) => absoluteUrl(blogPostPath(post));

/** "April 6, 2026" */
export const formatPostDate = (date: Date) =>
	date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
