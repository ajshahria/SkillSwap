# UI plan

An audit of the live site at 1440px and 390px, and what to do about it.

## What the research says

- An empty state should say what is happening, why, and what to do next ([NN/g](https://www.nngroup.com/videos/empty-states-in-application-design-guidelines/), [UX Planet](https://uxplanet.org/empty-state-design-a-practical-guide-94ad0adbda45)).
- If something is important enough to show in a list, people need a way to filter by it ([Baymard](https://baymard.com/research-articles/have-filters-for-list-item-info)).
- Showing which filters are applied helps people keep their bearings ([Baymard](https://baymard.com/research-articles/current-state-product-list-and-filtering)).
- Marketplaces should match people quickly and give visitors reasons to trust each other ([Sharetribe](https://www.sharetribe.com/academy/online-marketplace-design-principles/)).

## Tasks

1. **Layout**: one page width, so the left edge never moves. Footer at the bottom of short pages. Dropdown arrows with room around them.
2. **Empty states**: separate "nothing is open" from "your filters match nothing", each with a next step.
3. **Dead ends**: a next action on freelancer profiles, closed tasks and at the end of the home page.
4. **Scanning**: an icon and colour per category on task cards, and removable filter chips.
5. **Freelancers**: search, skill filter and sorting.
6. **Honest numbers**: count finished projects from real projects instead of a stored figure.
7. **Pages**: a "next step" button in the hero demo, plans that can be compared, and a full-width FAQ.
8. **Phone**: shorter home page and footer.

Done when the end-to-end tests pass, including accessibility and 360px checks, and new screenshots show each problem fixed.
