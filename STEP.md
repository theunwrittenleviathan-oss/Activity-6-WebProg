# Step 2 of 16: Routing: React Router, Layout and placeholder pages

Install React Router and wrap the app in `BrowserRouter`. `App.jsx` defines the routes. `Layout` shows the current page where `<Outlet />` is. The three pages are placeholders for now.

## Files in this step
**New:**
- `src/components/Layout.jsx`
- `src/components/ScrollToTop.jsx`
- `src/pages/Home.jsx`
- `src/pages/NotFound.jsx`
- `src/pages/Order.jsx`
- `src/pages/Reservation.jsx`

**Changed:**
- `package.json`
- `src/App.jsx`
- `src/main.jsx`

> `package.json` changed, so run `npm install` again.

## Run and check
1. Run `npm install` (new package: react-router), then `npm run dev`.
2. Type `/reservation`, `/order` and `/anything` after the address. Each shows a different heading.

## Suggested commit message
```
Add React Router with Layout and placeholder pages
```

## One-line explanation for the video
> I used React Router so Home, Reservation and Order are separate pages with their own URLs.
