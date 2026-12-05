import type { CollectionEntry } from 'astro:content';

type Status = CollectionEntry<'work'>['data']['status'];

/**
 * Live projects first, then work in progress, then previews: a project still being
 * built is the newest work, so it should be seen before the older previews.
 */
const STATUS_ORDER: Record<NonNullable<Status>, number> = { live: 0, wip: 1, preview: 2 };

const rank = (status: Status) => (status ? STATUS_ORDER[status] : 0);

/** Sort order for project lists: by status, then newest first. */
export function compareProjects(a: CollectionEntry<'work'>, b: CollectionEntry<'work'>): number {
	return rank(a.data.status) - rank(b.data.status)
		|| b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
}
