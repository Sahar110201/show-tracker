# Contributions

## Sahar 

## M1: Proposal Plan

Organized the overview for the project

Created Git Page and added the remaining Team Members into the project

Created Issues to be worked on throughout the project

## M2: Express REST API

For M2, I set up the API project so it runs on port 4000. I wrote the error handling so that every error reply looks the same. I added the checks for bad data so that the API replies with a 400 that says which part is wrong. I also built the comments part which can show all comments, show one comment, add a comment, change a comment and delete a comment. I tested each one in the browser and with curl. I also wrote the api/README.md, which explains how to run the API and how to test the comments routes.

## M3: Next.js Frontend

I set up the web app and added the rewrite that sends /api requests to the Express API. I also made the layout with the header links. I built the search page and the show detail page and both of these pages get their data from our Express API. I also added the episode list to the API's show details route so that the detail page can show the episodes and their air dates.

# M4: MongoDB persistence

For M4 I connected the API to MongoDB with Mongoose. I wrote `db.js` which turns on `sanitizeFilter`and stops with a clear message if `MONGODB_URI` is missing and connects before the server even starts listening. I also added `MONGODB_URI` with a fake value to `.env.example`. I also updated the error handler so Mongoose validation errors and bad values give a 400 with field details and I also wrote a `findById` helper so a badly formed id or a missing document can give a 404. I also made the shared `toJSON` options that rename `_id` to `id` so the frontend keeps working, and I updated `formErrors.js` so the forms show the field errors from the API. I also wrote the seed script and Readme. 

## M5: Sign up, sign in and security

For M5 I made sure that only the right people are able to change things. I also made the routes that add, edit or delete the watchlist items and comments and it requires the user to login so someone who is not logged in will get a 401 error. I also added an owner to every watchlist item and comment and the owner is saved from the logged-in user, never from what the user sends. I also made it so a user cannot edit or delete someone else's item and they get a 403 error even if they try. The watchlist now only shows the user that is logged in its own items. I also updated the seed script so every item and comment has an owner. 

## M6: README, Overview and Individual Walkthough Video

For M6, I wrote the root README with the live links, the test account, the screenshots and the instructions for running the app. Also created the project overview and individual walkthrough videos demonstrating the Show Tracker's purpose, functionality and key features. Presented the frontend search and show details pages and explained the backend ownership verification process using `checkOwner`, including authentication, authorization, and error handling to protect users' watchlist items and comments.

## Misha

## M1: Proposal Plan

Added api, docs and web folders

Added CONTRIBUTIONS and README files for folders

Brainstormed on the Databse Design of the Project for MongoDB

## M2: Express REST API

For M2, I was responsible in creating a watchlist feature. I created both watchlist.js router and watchlistlogic.js controller that is responsible in listing items, searching one item, adding new items, updating them and removing them. I also added validation so API returns 400 message if we receive wrong information. 

## M3: Next.js Frontend

For M3, I worked on the Watchlist portion of the frontend. I created a Watchlist Page where a user can add the show or a movie they would like to watch. I also created an edit section where a user can edit their current list if they had made a mistake somewhere and it allows them to change rating, status or the name using TVMazeID. Additionally I added loading.js and error.js so a person can see a loading state when the data is being fetched and giving an error message of API not working. 

# M4: MongoDB persistence

For M4, I created WatchlistItem.js to move our watchlist to MongoDB using mongoose. It is made to make sure the data doesn't disappear when we would turn off the site when testing it. I also added filtering, sorting, pagination and a new "episode watched" section where a person can track on which episode they are and update their rating as they are going along the show they are watching.

## M5: Sign up, sign in and security

For M5, I was responsible on frontend side of the project. I created the login and register pages that would allow users to create their accounts to have their own Watchlists and comments section they can create and edit their own comments. I added AuthContext where the website checks sign in users. I also changed the header where a signed out user will see a login and register button and a signed in person will see their email and an option to logout of the page. We also have protected pages for each user that only they can access while signed out users will be pushed to login page to access their own. Comment section allows every user to see each other comments, however it will restrict them from editing each other comment (only user's own comments can be edited).  

## M6: Deployment, presentation and walkthrough

For M6, I was focusing on improving the frontend design for the phone side, adjusting buttons, navigation, forms and show details page to fit to the small screens. I also added Dark Mode toggle, allowing people to switch themes if they want to. I was also responsible in collecting videos for presentation and pushing them to my YouTube channel for our group. 

## Randy

## M1: Proposal Plan

Brainstormed on the API Deisgn and TVmaze

Researched on Error Handling

## M3: Next.js Frontend

For M3, I built the comments part of the frontend. I put all of it in its own component, web/app/components/CommentsSection.js, so the show detail page only needed one line added to it. The section lists the comments for that show, has a form to add one, and a delete button on each comment. I also made an all comments page at /comments and an edit page at /comments/[id]/edit, which sends you back to the show page after you save so you can see the change. Both forms turn the submit button off while they are sending, and when the API answers with a 400 the message is printed right under the text box. I added a React Context in web/app/components/MessageContext.js with a green bar in the layout, so a message like "Comment added" is still on screen after you move to another page.

## M4: MongoDB persistence

For M4 I moved the comments from the array they were kept in over to MongoDB, and I added the filter, sort and paging controls to the watchlist page.

I wrote the comments model in api/src/models/Comment.js. A comment has the text, the tvmazeId and a watchlistItem field, which is the link to a watchlist item. I put all the checks in the model itself instead of the zod schema the controller used before, so the text has to be 1 to 500 characters after the spaces are trimmed off and the tvmazeId has to be a whole number of 1 or more. Sahar's error handler already turns a Mongoose validation error into a 400 with one message per field, which is the same shape the forms were already reading, so the messages still show up under the text box without me changing the forms.

Then I rewrote api/src/controllers/comments.js so all five routes use the database. The link is worked out by the API: the comment form on the show page only knows the TVmaze id, so the controller looks for the watchlist item with that tvmazeId and links the comment to it. A show you have not added to your watchlist yet can still be commented on, and its link is just left empty, so commenting still works on any show you find through search. GET /api/comments/:id is the populate route, which uses populate() to send the whole watchlist item back with the comment instead of only its id, so the edit page can show "On your watchlist as The Bear, watching, 4 episodes watched" without a second request. I also added ?tvmazeId= and ?watchlistItem= to the list route, so the comments section asks for only the comments it needs instead of downloading every comment and filtering them in the browser. For the 404s I reused Sahar's findById helper, which I gave an extra argument so it can populate as well, and which means a badly formed id answers 404 without the database being asked.

On the frontend I rebuilt web/app/watchlist/page.js. It now has a status dropdown, a sort dropdown and Previous and Next buttons. They all work through the address, for example /watchlist?status=watching&sort=rating&page=2, so reloading the page, pressing the back button or sending someone the link all give the same view. The two dropdowns are a plain form like the one on the search page, so there is no client side JavaScript needed, and picking a new filter sends you back to page 1. Previous and Next are links that carry the status and sort along with them, and they turn into plain grey text on the first and last page. The page also says how many shows matched and which page you are on. I made sure a hand typed address cannot break the page: anything the API would reject, like ?sort=bogus or ?page=-5, falls back to the default instead of showing the error screen.

I tested all of it with curl and in the browser, and wrote the comments tests, the model description and the corrected watchlist query parameter table into api/README.md.

## M5: Sign up, sign in and security

For M5 I built the backend for accounts and security, and pushed it early because the ownership checks and the frontend login pages depend on it. I installed bcryptjs, express-session, connect-mongo, helmet and express-rate-limit. I wrote the User model in api/src/models/User.js with a unique email and a password that is only stored as a bcryptjs hash. The password has to be at least 8 characters and at most 72 bytes, because bcrypt ignores anything after 72 bytes, and the hash is left out of every query and every JSON reply so it can never be sent back. I added the four routes in api/src/routes/auth.js: register, login, logout and me, which answers with the signed-in user or a 401. A wrong email and a wrong password give the same 401 message so the login form cannot be used to check who has an account. Sessions are stored in MongoDB with connect-mongo, the cookie is httpOnly, sameSite lax and secure in production, and register and login both start a brand new session. The server refuses to start if SESSION_SECRET is missing. I wrote the requireAuth middleware that the watchlist and comment routes use, added helmet() to the app, and put a rate limit of 10 tries per 15 minutes on register and login that answers 429. I added the two demo users to the seed script, checked that no secrets were ever committed to the repo or its history, added SESSION_SECRET and NODE_ENV with fake values to api/.env.example, and wrote the auth and environment variable sections of api/README.md.

M6 API and database:

1. Health route, clean shutdown, trust proxy, engine version
You added a simple /api/health endpoint — it's just a URL that returns "I'm alive" so the hosting service (Render) can check if your server is running. Clean shutdown means your server closes its database connection properly when it stops, instead of just cutting off. trust proxy is a setting needed when your app sits behind Render's servers. And you set the Node version to 24 so Render knows which version to use.

2. Atlas database setup
You created a new MongoDB Atlas user specifically for this app (not sharing someone's personal login), and you opened up the network settings so Render's servers are allowed to connect to the database.

3. Render deployment
You set up the actual hosting on Render — created the web service, added the environment variables (like the database connection string and any secret keys), and pointed the health check to /api/health so Render knows how to monitor the app.

4. Seeding the live database
You ran a script to populate the production database with starter data, and created a test account with a unique password so the team (or a marker) can log in and try the app without signing up.
