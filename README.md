# Show Tracker

Show Tracker is a website where you keep a personal watchlist of TV shows. You can search for a show, mark it as plan to watch, watching, finished or dropped, log how many episodes you have watched, rate it from 1 to 5, and leave comments. Show details and episode lists come from the TVmaze API. Every user has their own account and can only change their own items.

![Search page](docs/screenshots/search.png)
![Search page](docs/screenshots/search2.png)
![Show details page](docs/screenshots/details.png)
![Watchlist page](docs/screenshots/watchlist.png)

## Live site

<<<<<<< HEAD
- Website: https://show-tracker-theta.vercel.app/
- API: https://show-tracker-api.onrender.com
=======
- Website: https://show-tracker.vercel.app/
- API: https://show-tracker-api.onrender.com/
>>>>>>> main
- Presentation video: https://www.youtube.com/watch?v=e0tEaPF2kpU

The API runs on Render's free plan which sleeps when it is not in use so that the first request after a break can take up to 2 minutes.

## Test account

- Email: demoexample1@gmail.com
- Password: class1234

This account already owns some shows and comments.

## Members

CPAN 212 Group 7.

Sahar (Sahar110201)

Misha (KiPMaster127-code)

Randy (randyrampersaud1337)

## Tech stack

Next.js 16 (Vercel), Express 5 (Render), MongoDB Atlas with Mongoose, express-session with connect-mongo, bcryptjs, helmet, express-rate-limit, and the TVmaze API.

## Run it on your computer

1. API: `cd api`, then `npm install`. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `SESSION_SECRET`. Run `npm run seed` to add sample data, then `npm run dev`. The API runs on http://localhost:4000.
2. Website: `cd web`, then `npm install`. Copy `.env.example` to `.env.local` and set `API_URL=http://localhost:4000`. Run `npm run dev`. The website runs on http://localhost:3000.

Start the API first.

## Beyond the checklist

ThemeToggle built by Misha (KiPMaster127-code).
This toggle allows users to switch between light and dark themes, providing a more comfortable viewing experience and improving accessibility across the application.

## Known problems

- The first request after a break is slow because the free API plan sleeps.

## AI use

Sahar: I used Claude to help correct my code and debug the code for M2 and M3. Whenever I got stuck somewhere or I kept getting erorrs, I copy pasted my code into claude to ask for its help and see where I went wrong. For M4, I used claude and ChatGPT when I got stuck and should not connect the MangoDB properly. I also got stuck on a error handler code where I was not able to figure out where I was wrong and when I pasted that code onto Claude, it showed me a typo. Additionaly, the seed.js I was also stuck on that where I asked for Calude's help. For M5, I used Claude to confirm whether the code was correct and help me understand what mistakes were made. For M6, I did not use claude as much, I only used it see explain the deployment steps from our course notes. 

Misha: I had to use Claude to debug my watchlistlogic.js when I would get errors and explain what some of the errors would mean in order to fix the problem. For M3, I used it to help me debug the wactchlist/page.js. For M4 I used ChatGPT to help me setup my MongoDB correctly, originally I've had problem connecting the project to Atlas and the seed would give out querrySrv error. For M5, I used Claude at the beginning when I was pulling Randy and Sahar's work into my project. I ran into my first merge conflict in watchlistlogic.js, Claude has helped me to understand what git stash does and how it could temporarily save my local changes. After pulling from the branch, I restored my changes, compared both versions of the file, removed the conflict, and kept both my existing watchlist work. After that I used it to help me fix the errors when writing codes. For M6, no AI was used.

Randy: Used Claude code with debugging /controller/show.js, /routes/shows.js, tvmaze.js, server,js  and implementing TVmaze API and used it help me with the file structure. For M4 I used Claude to explain how Mongoose populate() and the ref field work, because I was not sure why my watchlistItem field kept coming back as just an id. I also asked it why my comment validation messages were not reaching the form, and it pointed out that I had left the old zod check in the controller so the model rules were never being run. When I was building the filter and sort controls on the watchlist page I asked it how searchParams works in Next.js 16, since it is a promise now and has to be awaited, and I used it to check my understanding of why a plain form was a better fit there than a client component.

Randy M5:

For my M5 contribution (authentication system), I used Cursor with Claude to help scaffold the auth implementation based on the requirements my team agreed on (sign up, sign in, sessions, security). I provided the full task breakdown as a prompt and Cursor generated the initial code for:

The User model with bcryptjs password hashing
The four auth routes (register, login, logout, me)
Session setup with express-session and connect-mongo
Helmet and rate-limiting middleware
Updates to the seed script and .env.example

I also used Claude (claude.ai) to help troubleshoot git issues when cloning and running the project locally, including fixing a missing require-auth.js file and a duplicate function declaration in watchlistlogic.js on the main branch.


## Changes from the wireframes

Sahar

**Search page:** the results are shown as rows with the poster, rating, title, premiere date, genres, a short description, and a "View details" button, as in the wireframe. The episode count from the wireframe is not shown, because TVmaze's search results do not include the number of episodes.

**Show details page:** the episodes are grouped into collapsible seasons instead of one flat list because long shows have too many episodes for a single list. The rating shown in the page banner is TVmaze's rating out of 10 and the user's own rating out of 5 is set on the watchlist forms. The page also shows the show summary and the genres as tags which are not in the wireframe.

**Profile page:** the Profile page from the wireframes is not built in M3.

Misha

**Dashboard Page:** Currently the Watchlist Page displays the Status of the movie, TVMazeID and its rating, We also have a Edit feature where a user can edit their Watchlist as they are going along through their movie or a show.

## Individual Walkthroughs as The Dropbox was missing

Sahar - https://www.youtube.com/watch?v=aZtaCch7hKc

Misha - https://www.youtube.com/watch?v=B_P9sjuPF2g

Randy - https://www.youtube.com/watch?v=6onu_Y46Rj0

## M2 and M3 Demo Video

https://www.youtube.com/watch?v=oMgRrIuu0_I



