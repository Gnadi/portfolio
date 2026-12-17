/**
 * The yearly review ("Wrapped") that the homepages feature for a few weeks
 * around New Year. The article itself lives on the blog; the portfolio only
 * shows a one-line score under the hero buttons that links to it.
 *
 * One entry per year. Next year: add an entry, nothing else.
 */

export interface Figure {
	value: number;
	label: { en: string; de: string };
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
	 * The figures on the score line, in order. Take them from the article
	 * itself, so the homepage never says something the review does not.
	 */
	figures: Figure[];
}

export const yearInReviews: YearInReview[] = [
	{
		year: 2026,
		url: 'https://blog.gnadlinger.me/blog/wrapped-2026/',
		lang: 'de',
		from: '2026-12-17',
		to: '2027-02-28',
		// As in the article's headline: "9 Projekte, 2.402 Deployments und ein KI-Agent".
		figures: [
			{ value: 9, label: { en: 'projects', de: 'Projekte' } },
			{ value: 2402, label: { en: 'deployments', de: 'Deployments' } },
		],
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
