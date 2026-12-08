
# Week 9 Day 4 — Pagination & Infinite Scroll

## 1. Offset and Limit

- `limit` defines how many products to request.
- `skip` defines how many products to skip.
- Example: limit 12 and skip 12 returns the second group.

## 2. Numbered Pagination

- Displays products in pages.
- Uses React Query `useQuery`.
- Uses placeholderData to keep previous results visible.
- Uses URL search parameters to remember the current page.
- Prefetches the next page.

## 3. Load More

- Uses `useInfiniteQuery`.
- Loads another group when the user clicks a button.
- Keeps previously loaded products visible.

## 4. Infinite Scroll

- Uses `useInfiniteQuery`.
- Uses IntersectionObserver to detect the sentinel.
- Automatically requests the next group.
- Includes a manual Load More fallback.
- Uses an aria-live region for accessibility.

## Comparison

| Pattern | Advantages | Disadvantages |
|---|---|---|
| Numbered Pagination | Easy navigation and shareable URLs | Requires page clicks |
| Load More | User controls loading | Requires button clicks |
| Infinite Scroll | Continuous browsing | Footer can be harder to reach |

## Important React Query concepts

- `useQuery`: fetches a single page.
- `useInfiniteQuery`: manages multiple pages.
- `placeholderData`: keeps previous data while the next query loads.
- `prefetchQuery`: fetches data before the user needs it.
- `getNextPageParam`: determines the next page parameter.
- `fetchNextPage`: requests the next group.
