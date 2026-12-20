# Voyara — Animated Travel Budget Project

Voyara is a responsive portfolio website that explores sample trip budgets and compares destinations. It works entirely in the browser, so it can be published with GitHub Pages without installing packages or configuring an API.

## What's included

- Animated hero, moving route, floating cards, scroll reveals, and motion accessibility support.
- Trip planner for starting city, travel month, nights, adults, children, budget, travel preference, and priorities.
- Eight example destinations, category filters, search, and up to three destinations in a side-by-side comparison.
- Sample cost breakdown, ranking explanation, itinerary ideas, and a copyable trip summary.
- Browser storage remembers planner settings between visits.
- Mobile and desktop layouts.

**Data note:** All prices, scores, journey times, and itinerary ideas are invented demonstration values. Voyara does not fetch live prices, calculate actual routes, check availability, or take reservations. This is a design and coding project, not a booking service.

## Files

- `index.html` — page content.
- `styles.css` — design, layout, and animations.
- `app.js` — destinations, example estimate model, and interactions.
- `README.md` — project information and deployment steps.

## Open on your computer

Extract the ZIP and double-click `index.html`. Keep the three website files together in the same folder.

## Publish on GitHub Pages

1. Sign in to GitHub and create a **new public repository**, for example `voyara-travel-project`.
2. Extract the ZIP on your computer. In the new repository, choose **Add file → Upload files**.
3. Upload the **four extracted files**, including `index.html`. Do **not** upload only the ZIP. Make sure `index.html` appears at the top level of the repository.
4. Commit the files to the `main` branch.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then click **Save**.
7. Wait for publishing. The link will look like `https://YOUR-USERNAME.github.io/voyara-travel-project/`. GitHub also displays the exact site URL in **Settings → Pages**.

If you see a 404, check that the Pages branch is `main`, the folder is `/(root)`, and `index.html` is at the root. Publishing can take several minutes.

## Customize

Edit the `DESTINATIONS` array in `app.js` for the example destination cards and cost assumptions. Edit the copy in `index.html`; change theme colors and animation timing in `styles.css`. The footer contains the project author credit.

Made as a portfolio project by Aditya Savaliya.
