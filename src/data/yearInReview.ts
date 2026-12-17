import { BLOG_URL } from '../lib/schema';

/**
 * The yearly review ("Wrapped") that the homepages feature for a few weeks
 * around New Year. The article itself lives on the blog; the portfolio only
 * shows a small score bug on the portrait that links to it.
 *
 * One entry per year. Next year: add an entry, nothing else.
 */

export interface ExtraRow {
	label: { en: string; de: string };
	value: number;
}

export interface YearInReview {
	year: number;
	/** The article on the blog. */
	url: string;
	/** The language the article is written in. */
	lang: 'en' | 'de';
	/**
	 * The window the teaser is shown in, as `YYYY-MM-DD`, both days included.
	 * Checked at build time, and once more in the browser for the end date,
	 * so the teaser goes away on time even before the next deploy.
	 */
	from: string;
	to: string;
	/**
	 * Rows for the score bug beyond the two counted from the project
	 * collection, e.g. blog posts or commits. Leave empty until the numbers
	 * are known: rows that are not here are not shown. Only the desktop bug
	 * shows them; on a phone it stays one line.
	 */
	extraRows: ExtraRow[];
}

export const yearInReviews: YearInReview[] = [
	{
		year: 2026,
		// TODO: the article's own URL and its publish date, once it is out.
		url: BLOG_URL,
		lang: 'de',
		from: '2026-12-17',
		to: '2027-02-28',
		extraRows: [],
	},
];

/** The end of the window as an instant: the last second of `to`, Vienna time. */
export function windowEnd(review: YearInReview): number {
	return new Date(`${review.to}T23:59:59+01:00`).valueOf();
}

/** The review whose window includes `now`, if any. */
export function activeYearInReview(now = new Date()): YearInReview | undefined {
	const t = now.valueOf();
	return yearInReviews.find(
		(review) => t >= new Date(`${review.from}T00:00:00+01:00`).valueOf() && t <= windowEnd(review),
	);
}
