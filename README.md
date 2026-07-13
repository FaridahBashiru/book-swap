# Book Swap

A small app where people can list books they're happy to lend, and browse
what others have shared. Books show up "on the shelf" as cards with a
colored spine.

## What works right now (v1)

- Browse all listed books on the home page
- Add a new book via a form (`+ Add a book`)
- Books you add are saved in your browser (localStorage), so they'll still
  be there next time you open the site on the same computer/browser
- A few sample books are pre-loaded so the shelf isn't empty on first load

## What's NOT in v1 (future ideas)

- User accounts / login
- A "request to borrow" button that notifies the owner
- Real photo uploads (currently books are just text + a colored spine)
- Reading clubs / meetups page
- A real shared database (right now, books you add only show on your own
  browser — someone else opening the site won't see them, since there's no
  server storing them yet)

These are good next steps once v1 feels solid — happy to help build any of
them when you're ready.

## Running it locally

```bash
npm install
npm run dev
```
Open http://127.0.0.1:3000

## Deploying

Same as your portfolio: push to GitHub, import the repo on
[vercel.com](https://vercel.com), click Deploy.

## File guide

```
app/
  page.js        — home page (hero + book shelf)
  add/page.js    — add-a-book form
  layout.js      — page shell + metadata
  globals.css    — fonts + base styles
components/
  Nav.js         — top nav bar
  BookCard.js    — individual book card with colored spine
lib/
  books.js       — sample books + localStorage read/write logic
```
