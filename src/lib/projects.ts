import type { CollectionEntry } from 'astro:content';

type Status = CollectionEntry<'work'>['data']['status'];

/**
 * Live projects first, then work in progress, then previews: a project still being
 * built is the newest work, so it should be seen before the older previews.
 */
const STATUS_ORDER: Record<NonNullable<Status>, number> = { live: 0, wip: 1, preview: 2 };

const rank = (status: Status) => (status ? STATUS_ORDER[status] : 0);

/** Explicit `order` first; entries without one come after those that have it. */
const position = (order: number | undefined) => order ?? Number.MAX_SAFE_INTEGER;

/** Sort order for project lists: by status, then the explicit `order`, then newest first. */
export function compareProjects(a: CollectionEntry<'work'>, b: CollectionEntry<'work'>): number {
	return rank(a.data.status) - rank(b.data.status)
		|| position(a.data.order) - position(b.data.order)
		|| b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
}

type StackEntry = CollectionEntry<'work'>['data']['stack'][number];

export interface StackGroup {
	group: string | null;
	items: string[];
}

/**
 * Stack as groups. Loose strings (the older flat format) are collected into one
 * unnamed group, so both formats render the same way.
 */
export function stackGroups(stack: readonly StackEntry[]): StackGroup[] {
	const loose = stack.filter((entry): entry is string => typeof entry === 'string');
	const grouped = stack.filter((entry): entry is Exclude<StackEntry, string> => typeof entry !== 'string');
	return [
		...grouped.map(({ group, items }) => ({ group, items })),
		...(loose.length ? [{ group: null, items: loose }] : []),
	];
}

/** Every stack item in order, for structured data and search. */
export function flatStack(stack: readonly StackEntry[]): string[] {
	return stackGroups(stack).flatMap(({ items }) => items);
}
