# Applied

**Track every co-op application and prepare with interview questions shared by students.**

- **Live app**: https://applied-coop-tracker.vercel.app
- **Demo video**: https://youtu.be/7AXJjcRzH2I
- **Slides**: https://docs.google.com/presentation/d/1sHqLEOZx_vopunMsvHNZkUDvcXLVi7biIN39tax8u2Y/edit?usp=sharing
- **Usability study reports**: https://drive.google.com/drive/folders/1mLO0sh8hTaQ474DVbrvlCGm3ZSbpUzbK?usp=sharing

## Authors

- **Kothuri Venkata Srujan**: Application Tracker (users, Passport authentication, applications collection, status board)
- **Lakshmana Kontemukkula**: Interview Question Bank (questions collection, question seed, question search, detail, and form)

## Class
#peer review
CS 5610 Web Development, Northeastern University, taught by John Alexis Guerra Gómez.
Class page: https://johnguerra.co/classes/webDevelopment_online_fall_2026/

## Project objective

Co-op search at Northeastern means applying to dozens of companies at once. Most students track applications in a spreadsheet or not at all, lose track of who replied, and find past interview questions scattered across group chats.

Applied has two independent features:

1. **Application Tracker** (login required): log every application (company, role, date applied, status, notes), see them on a board grouped by status (Applied, Interviewing, Offer, Rejected), move them between statuses with one click, and filter by company, role, status, or date range. Applications are private to each account.
2. **Interview Question Bank** (public to browse; sharing, editing, and deleting require an account): search interview questions by keyword, company, topic, difficulty, and interview round. Open a question to read its preparation notes, and share, edit, or delete questions you were asked yourself.

The full design document, with personas, user stories, and wireframes, is in [docs/DESIGN.md](docs/DESIGN.md).

## What's new in the final version

- **Design system**: Bricolage Grotesque and Source Sans 3 fonts, a calm teal palette, a spacing scale, and one set of button styles used everywhere (teal to approve, outlined to cancel, red outline to delete).
- **Dark theme**: follows your system setting by default; the **Dark theme** button in the navigation bar switches it and remembers your choice.
- **Drag and drop**: drag an application card to another column on the board. The **Move to** buttons still work for keyboard users.
- **Insights page**: totals, a count for each status, your response rate, and a chart of applications per week for the last 12 weeks.
- **Question bank usability**: active filters are highlighted and shown as removable chips, empty results explain which filters are on, an **All questions / My questions** toggle, a **Yours** label with an Edit button on your own questions, and a short explanation of why sharing needs an account.

## How to use

**Application Tracker**

1. Log in (or create an account), then open **My Applications**.
2. Select **+ Add application** and enter the company, role, date applied, status, and any notes.
3. Move a card to another status by dragging it to another column, or with its **Move to** buttons.
4. Narrow the board with the **Filter applications** form (company, role, status, date range).
5. Open **Insights** to see your totals, response rate, and applications per week.

**Interview Question Bank**

1. Open **Question Bank** (no login needed). Search by keyword and filter by company, topic, difficulty, and interview round. Active filters appear as chips you can remove one at a time.
2. Open a question to read its company, role, round, and preparation notes.
3. Logged in, select **+ Share a question** to post one. Use **My questions** to list only yours; each shows a **Yours** label and an **Edit** button. Edit and Delete are also at the top of your question's page.

Use the **Dark theme** button in the navigation bar to switch between light and dark.

## Screenshots

**Home page**: what Applied does, with step-by-step instructions for both features.

![Applied home page](docs/screenshots/home.png)

**Application Tracker**: applications grouped by status, with filters. Drag a card to another column or use its Move to buttons.

![My Applications status board](docs/screenshots/application-board.png)

**Insights**: totals per status, response rate, and applications per week.

![Insights page](docs/screenshots/insights.png)

**Dark theme**: the same board in the dark theme.

![My Applications status board in the dark theme](docs/screenshots/application-board-dark.png)

**Interview Question Bank**: search and filter 1,200 interview questions, or switch to My questions to see your own.

![Interview Question Bank](docs/screenshots/question-bank.png)

**Question detail**: interview details and preparation notes.

![Question detail page](docs/screenshots/question-detail.png)

## Design

**Fonts.** Headings use **Bricolage Grotesque** (600 and 700) and body text and controls use **Source Sans 3** (400, 600, and 700), loaded from Google Fonts. Bricolage Grotesque is a friendly, slightly condensed grotesque that gives headings personality, while Source Sans 3 is a highly legible humanist sans for forms and dense lists. They pair well because they have similar x-heights and proportions but clearly different character, so headings stand out without clashing with the body text. Type scale: 0.8, 0.9, 1, 1.25, 1.6, and 2.2 rem, with line height 1.5 for body text and 1.2 for headings.

**Palette.** Calm, trustworthy colors for a career tool: teal for progress and approval, with a warm amber accent. All values are CSS variables in `frontend/src/styles/global.css`; the dark theme overrides every one of them.

| Role              | Light     | Dark      | Used for                                          |
| ----------------- | --------- | --------- | ------------------------------------------------- |
| Background        | `#F4F7F6` | `#0F1A1C` | page background                                   |
| Surface           | `#FFFFFF` | `#16262A` | cards, forms, navigation bar                      |
| Surface 2         | `#EAF0EE` | `#1D3236` | board columns, chips, hover                       |
| Border            | `#CDD8D5` | `#2E474C` | card outlines, dividers                           |
| Strong border     | `#5F7378` | `#7E9A9F` | input and secondary button borders (at least 3:1) |
| Text              | `#14262A` | `#E6EEEC` | body text                                         |
| Muted text        | `#4C5F63` | `#A9BCB8` | secondary text                                    |
| Primary (approve) | `#1F7A6E` | `#4FC1AE` | primary buttons, links, active states             |
| Primary hover     | `#17615A` | `#7AD6C6` | hover, active navigation link                     |
| Accent / focus    | `#F2A33A` | `#F2A33A` | decorative top border, focus ring (never text)    |
| Danger            | `#B3261E` | `#F28B82` | Delete buttons, error messages                    |
| Applied           | `#2F5F9E` | `#8DB6EC` | status column and stat card                       |
| Interviewing      | `#8A5300` | `#F0B254` | status column and stat card                       |
| Offer             | `#1D6B3F` | `#6FD39A` | status column and stat card                       |
| Rejected          | `#8A3B3B` | `#E59A9A` | status column and stat card                       |

Every text and background pair we use reaches at least 4.5:1 contrast (most are above 6:1), and borders that identify controls reach at least 3:1. The focus ring is a 3px amber outline with a dark inner ring, so it is visible on every background.

**Buttons.** One rule set across both features: **primary** (teal fill) for actions that approve or save (Add application, Save changes, Share question, Log in, Create account); **secondary** (outlined) for cancel and neutral actions (Cancel, Clear filters, Log out, Previous/Next, Move to, Edit); **danger** (red outline, red fill on hover) for every Delete. All buttons share the same height, radius, weight, and focus ring.

**Spacing.** A 4px-based scale (4, 8, 12, 16, 24, 32, 48 px) and two radii (6 and 10 px). Every page uses the same centered container with the same side padding.

## Accessibility

- **Keyboard**: every feature works with the keyboard alone. A **Skip to main content** link is the first focusable element. Drag and drop has a keyboard alternative (the **Move to** buttons). Opening the application form moves focus into it, Escape or Cancel closes it and returns focus to the button that opened it, and removing a filter chip, changing pages, deleting, or logging out keeps focus on the page instead of losing it.
- **Structure**: header with navigation, one `main`, and a footer; exactly one `h1` per page with no skipped heading levels; real `button`, `a`, `input`, and `select` elements for everything interactive.
- **Not color alone**: statuses, active filters, the pressed theme and All/My toggles, and drop targets all have a text label or a shape change as well as a color.
- **Charts**: the weekly chart is an SVG with a descriptive label, plus a visually hidden data table with the same numbers for screen readers.

**axe** (wcag2a, wcag2aa, wcag21aa, wcag22aa, best-practice): 0 violations on every page (home, login in both modes, My Applications with the form open and closed, Insights, Question Bank with filters and with no results, question detail for your own and someone else's question, share and edit forms, and the 404 page), logged in and logged out, in both light and dark themes.

**Lighthouse accessibility**: 100 on `/`, 100 on `/applications`, 100 on `/questions`, and 100 on `/stats`.

Justified items:

- axe marks the weekly chart's SVG text as "needs review" for color contrast because it cannot determine the background of SVG text. We checked these by hand: 6.72:1 (light) and 7.86:1 (dark) for axis labels, and 15.67:1 (light) and 13.24:1 (dark) for bar values.
- axe marks the decorative check mark inside the Dark theme button as "needs review" because it is a symbol rather than text. It is hidden from screen readers; the button's text label carries the meaning.
- Delete uses the browser's built-in confirmation dialog, which is keyboard and screen reader accessible but cannot be styled to match the app.

## Tech stack

- **Frontend**: React 18 with hooks, React Router, the Fetch API, PropTypes, and Vite
- **Backend**: Node.js and Express 5
- **Database**: MongoDB through the official native driver (no Mongoose)
- **Authentication**: Passport (`passport-local`) with `express-session` and `bcryptjs`. Sessions are stored in MongoDB by a small custom store in `backend/db/sessionStore.js`.
- **Code quality**: ESLint (flat config) and Prettier in both packages

No CORS middleware is needed. In development, Vite proxies `/api` to Express, and in production `frontend/vercel.json` forwards `/api` to the deployed API, so the browser only talks to one origin.

All data in the deployed app is synthetic, generated by `npm run seed` (1,000+ records across users, questions, and applications).

## Project structure

```
backend/
  app.js        Express app (exported for Vercel)
  server.js     starts the app locally
  config/       environment loading and shared constants
  db/           MongoDB connection and one module per collection
  auth/         Passport strategy and session serialization
  middleware/   requireAuth
  routes/       API routes
  seed/         synthetic data generator (npm run seed)
  utils/        validation helpers
frontend/
  vercel.json       forwards /api to the API and sends page URLs to index.html
  src/api/          fetch wrapper for the API
  src/components/   one folder per component: Component.jsx + Component.css
  src/hooks/        useDebouncedValue
  src/utils/        PropTypes shapes and constants
  src/styles/       global design tokens
docs/           design document and wireframes
```

## Build and run locally

Requirements: Node.js 20.12 or newer, and a MongoDB database (a free MongoDB Atlas cluster works).

1. Install dependencies:

   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Configure the backend by copying the example environment file and filling in your values:

   ```bash
   cp backend/.env.example backend/.env
   ```

   Set `MONGODB_URI`, `DB_NAME`, `SESSION_SECRET` (a long random string), and `DEMO_PASSWORD`. `.env` is git-ignored and must never be committed.

3. Seed the database with synthetic data. This replaces any existing data in the configured database.

   ```bash
   cd backend && npm run seed
   ```

   The demo accounts `kavya`, `daniel`, and `arun` (and seven more) use the `DEMO_PASSWORD` you set.

4. Start both servers in two terminals:

   ```bash
   cd backend && npm run dev
   ```

   ```bash
   cd frontend && npm run dev
   ```

   Then open http://localhost:5173.

## Deployment (Vercel)

The app is deployed as two Vercel projects from this repository:

| Project                       | Root Directory | Framework | URL                                         |
| ----------------------------- | -------------- | --------- | ------------------------------------------- |
| Frontend (the app users open) | `frontend`     | Vite      | https://applied-coop-tracker.vercel.app     |
| API                           | `backend`      | Express   | https://applied-coop-tracker-api.vercel.app |

`frontend/vercel.json` forwards every `/api/...` request to the API project and sends page URLs such as `/applications` to `index.html`, so React Router can show the right page. Because the browser only ever talks to the frontend's domain, no CORS setup is needed and the login cookie works normally.

To deploy your own copy:

1. Create the API project with Root Directory `backend` and add the environment variables `MONGODB_URI`, `DB_NAME`, `SESSION_SECRET`, and `NODE_ENV=production`.
2. Create the frontend project with Root Directory `frontend`. It needs no environment variables. If your API URL differs, update the destination in `frontend/vercel.json`.
3. In MongoDB Atlas, allow access from `0.0.0.0/0`, because Vercel's IP addresses change.

### Lint and format

```bash
cd backend && npm run lint && npm run format:check
cd frontend && npm run lint && npm run format:check
```

## License

[MIT](LICENSE)
