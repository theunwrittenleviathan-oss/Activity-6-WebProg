# Step 3 of 16: Navbar with mobile menu toggle

Add the `Navbar` component. The link list is data in `siteInfo.js`, rendered with `.map()` and a unique `key`. `useState` (`menuOpen`) shows and hides the menu on small screens.

## Files in this step
**New:**
- `src/components/Navbar.jsx`
- `src/data/siteInfo.js`

**Changed:**
- `package.json`
- `src/components/Layout.jsx`

> `package.json` changed, so run `npm install` again.

## Run and check
1. Run `npm install` (new package: react-icons), then `npm run dev`.
2. Click Reservation and Order in the navbar. The active link gets an underline.
3. Shrink the window below 768px. The hamburger button opens and closes the menu.

## Suggested commit message
```
Add Navbar with mobile menu toggle (useState)
```

## One-line explanation for the video
> The navbar gets its links through props, and useState controls the mobile hamburger menu.
