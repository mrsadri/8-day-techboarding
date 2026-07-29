# Day 7: How the Pieces Talk

## Why this matters

Everything you have learned so far describes how software is made and shipped. Today
describes how it actually works while it is running.

The word *API* is probably the most frequently used technical word you do not yet own. It
appears in sentences about delays, about limitations, about why a screen cannot show a
certain piece of information. By the end of today you will have sent API requests yourself
and read the responses, and the word will be concrete.

This family sits last in the program by priority, not by importance. It is here because it is
the family you can most easily learn on your own afterwards, now that you have the terminal
and the vocabulary to do so.

## Learning objectives

By the end of today you will be able to:

1. Explain what happens between clicking a button and seeing data appear
2. Send a real API request and read the response
3. Read a JSON response and find a specific value in it
4. Explain what a 404 and a 500 mean and why the design implications differ
5. Explain why "just add that field to the screen" is sometimes a two-week task

## Terms introduced today

### `client` and `server`

**In plain words.** The client is the thing the user interacts with, usually a browser or an
app. The server is a computer elsewhere that holds the data and does the heavy work. The
client asks, the server answers.

**Example.** Your browser is the client. The machine at `api.example.com` is the server.

**Why a designer cares.** Every loading state you have ever designed exists because of the
gap between the ask and the answer.

### `frontend`

**In plain words.** The part of the software that runs in the user's browser or device. What
they see and touch.

**Example.** The React application that renders the partner portal.

**Why a designer cares.** This is the part your design becomes. Frontend developers are your
closest collaborators.

### `backend`

**In plain words.** The part running on servers: business logic, data, rules, integrations.

**Example.** The service that calculates a premium, checks eligibility, and stores the
policy.

**Why a designer cares.** "That is a backend change" usually means longer and riskier than a
frontend change, and it usually means other teams are involved.

### `API` (Application Programming Interface)

**In plain words.** A defined way for one piece of software to ask another piece of software
for something. It is a contract: here is what you may ask for, here is the shape of what you
will get back.

**Example.** The frontend calls the API to get a list of policies. It does not know or care
how the backend finds them.

**Why a designer cares.** Every piece of data on every screen you design arrives through an
API. If the API does not return a field, you cannot design a screen that shows it, no matter
how obvious it seems. This is the single most common cause of "why can't we just show the
agent's name here?"

### `endpoint`

**In plain words.** One specific address within an API that does one specific thing.

**Example.** `GET /api/v1/policies` returns the list of policies. `GET /api/v1/policies/8842`
returns one specific policy.

**Why a designer cares.** When a developer says "there is no endpoint for that," they mean
the capability does not exist yet and someone has to build it. That is a backlog item, not a
five-minute change.

### `request` and `response`

**In plain words.** The message sent to the server and the message that comes back.

**Example.** Request: "give me policies for partner 42." Response: a list of eleven policies.

**Why a designer cares.** Every screen state you design corresponds to a moment in this
exchange: before the request, waiting for it, response arrived successfully, response arrived
empty, response failed, response never arrived.

### `HTTP method` (verb)

**In plain words.** The kind of action a request is performing. The four you will hear:
`GET` retrieves, `POST` creates, `PUT` or `PATCH` updates, `DELETE` removes.

**Example.** `POST /api/v1/policies` creates a new policy.

**Why a designer cares.** It tells you whether an action changes something. `GET` is safe to
repeat; `POST` is not, which is exactly why double-clicking a submit button can create two
records and why you need a disabled state on it.

### `status code`

**In plain words.** A three-digit number in every response saying how it went. 2xx means
success, 4xx means the client asked for something wrong, 5xx means the server broke.

**Example.** `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`,
`404 Not Found`, `500 Internal Server Error`.

**Why a designer cares.** These map directly to different error screens, and conflating them
produces bad UX. A 404 means "this does not exist" and you should offer a way back. A 401
means "log in again." A 403 means "you are logged in but not allowed" and telling that user
to log in again is infuriating. A 500 means "we broke, not you" and the copy should say so
and offer a retry.

### `JSON`

**In plain words.** The text format most APIs use to send data. Curly braces, keys, and
values, readable by both humans and machines.

**Example.**
```json
{
  "id": 8842,
  "status": "active",
  "premium": 4500000,
  "holder": { "name": "Ali Rezaei" }
}
```

**Why a designer cares.** Read a JSON response and you can see exactly what data a screen has
available. This is a superpower during design: you stop guessing whether a field exists.

### `payload` / `body`

**In plain words.** The actual data carried in a request or response, as opposed to the
addressing information around it.

**Example.** The JSON above is the response body.

**Why a designer cares.** "The payload is too large" is a real performance conversation, and
it is often about images or unnecessarily long lists in a design.

### `header`

**In plain words.** Extra information attached to a request or response that is not the data
itself.

**Example.** `Authorization: Bearer eyJhbGc...` proves who is asking.

**Why a designer cares.** Mostly context, but it explains where authentication lives.

### `token` / `authentication` / `authorization`

**In plain words.** Authentication is proving who you are. Authorization is what you are
allowed to do. A token is the string the client carries around as proof, obtained at login
and expiring after a while.

**Example.** A token expires after 30 minutes, the next request gets a 401, and the app sends
the user back to login.

**Why a designer cares.** Session expiry is a design problem. What happens to the form the
user had half-filled when the token expires is a decision someone makes, and it should be
you.

### `latency`

**In plain words.** How long a request takes to come back, measured in milliseconds.

**Example.** The quote endpoint averages 800ms but reaches 4 seconds at peak.

**Why a designer cares.** It is the number that tells you whether you need a spinner, a
skeleton, or an optimistic update. Ask for real latency numbers before designing a loading
strategy; the answer often surprises everyone.

### `timeout`

**In plain words.** The point at which the client gives up waiting.

**Example.** After 30 seconds with no response, the request fails with a timeout.

**Why a designer cares.** Something must appear on screen at that moment. Somebody designs
it, or the user sees nothing.

### `database`

**In plain words.** The organized store where the data actually lives, on the backend.

**Example.** A table of policies with a row per policy.

**Why a designer cares.** It is the bottom of the stack. When someone says "we do not store
that," they mean it is not in the database and adding it affects everything above it.

### `BFF` (Backend For Frontend)

**In plain words.** A backend layer built specifically to serve one frontend, combining and
reshaping data from several backend services so the frontend can make one simple call instead
of five complex ones.

**Example.** The portal's BFF calls the policy service, the partner service, and the pricing
service, then returns one tidy object shaped exactly like the screen needs.

**Why a designer cares.** If your team has a BFF, "reshape the data to match the screen" is a
much cheaper request than if it does not. It is worth knowing which world you are in before
you propose a data-heavy layout.

### `mock`

**In plain words.** Fake data standing in for a real API that is not ready yet.

**Example.** The frontend is built against mock policy data while the backend is still being
written.

**Why a designer cares.** You can ask for realistic mock data, including long names, empty
lists, and extreme values, so that implementation is tested against reality rather than three
tidy example rows.

### `rate limit`

**In plain words.** A cap on how many requests a client may make in a period.

**Example.** 100 requests per minute; beyond that you get a `429 Too Many Requests`.

**Why a designer cares.** It constrains designs that would fire a request on every keystroke,
such as live search.

## Hands-on task

**Time: 110 minutes.**

### Step 1: Your first API request, in the terminal

Open your Ubuntu terminal:

```bash
curl https://api.github.com/users/octocat
```

**What you should see.** A block of JSON with fields like `login`, `name`, `public_repos`,
and `created_at`.

**You just made an API request.** `curl` is a command-line tool for sending HTTP requests.
That address is an endpoint. The JSON is the response body.

Now try your own account:

```bash
curl https://api.github.com/users/YOURNAME
```

Your `public_repos` count should include the repository you created on day 5.

### Step 2: See the status code and headers

```bash
curl -i https://api.github.com/users/octocat
```

**What you should see.** Before the JSON, a line reading `HTTP/2 200` and then a list of
headers. `200` is the status code. Find the header showing your remaining rate limit.

Now request something that does not exist:

```bash
curl -i https://api.github.com/users/thisuserdefinitelydoesnotexist99999
```

**What you should see.** `HTTP/2 404` and a JSON body with a message.

**Write in `day-07-notes.md`:** if this were your product, what should the user see on
screen at this moment? Write the exact copy.

### Step 3: A more interesting API in Postman

Open Postman and click **New**, then **HTTP Request**.

Paste this URL, leave the method as `GET`, and click **Send**:

```
https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_max&timezone=auto
```

**What you should see.** A JSON response with a `daily` object containing a `time` array and
a `temperature_2m_max` array. Those coordinates are Tehran.

Now explore:

1. In Postman, look at the **Params** tab. Notice the URL's query parameters are broken out
   into a table. Change `latitude` to `36.30` and `longitude` to `59.60` (Mashhad) and send
   again. The numbers change.
2. Add a parameter `forecast_days` with the value `3`. Send. The arrays get shorter.
3. Look at the bottom right of the response pane: the status code, the time in milliseconds,
   and the size. **That time is latency, measured.** Send the same request five times and
   write down the range.
4. Now break it deliberately: change `temperature_2m_max` to `temperature_2m_maxx` and send.
   Read the error response and the status code.

**Write in your notes:**

1. The latency range you measured across five requests
2. The status code and message you got when you broke the parameter
3. Given this response shape, sketch in words what a 7-day forecast screen could show and,
   more importantly, **what it could not** show without a different request

### Step 4: Read your own product's data

Open your product in Chrome. Press **F12** to open DevTools and click the **Network** tab.
Tick **Fetch/XHR** to filter. Now reload the page.

**What you should see.** A list of requests. These are your product's real API calls.

Click one and explore the panes:

- **Headers**: the URL, the method, and the status code
- **Payload**: what was sent, if anything
- **Response** or **Preview**: the JSON that came back
- **Timing**: how long it took

Now do this deliberately. Pick one screen you have designed or will design, and answer:

1. How many API requests does this one screen make?
2. Which request supplies the data for the main content?
3. List every field in that response. Now list every field the screen actually displays.
   **The difference between those two lists is data you could design with and currently do
   not.**
4. What is the slowest request on the page, and how slow?
5. Find one field the design shows that required a second request. Would combining them help?

This exercise, repeated occasionally, is one of the highest-value habits a product designer
can have.

## Conversation task

**Time: 30 minutes. Person: a backend developer.**

Bring your list from step 4.

1. Take one endpoint my screen uses and walk me through what happens on your side from
   request to response.
2. Here are the fields the response returns and the fields we show. Why do the extra ones
   exist? Could I use them?
3. Do we have a BFF, or does the frontend call services directly? What difference does that
   make when I ask for data shaped differently?
4. What is the realistic latency on our slowest important endpoint, at peak?
5. If I asked for one new field on an existing screen, what would actually have to happen
   and how long would it take?
6. Where can I see our API documentation?

`[Manager to fill in: link to the team's API documentation, if it exists]`

**No team right now?** Read the [Open-Meteo API docs](https://open-meteo.com/en/docs) as if
they were your team's — you already sent requests to this API in the hands-on task today, so
its documentation is a real answer to "where can I see our API documentation?", not a
substitute one.

## Written exercise

**Time: 30 minutes.**

1. Add `## Day 7` to `my-glossary.md` for all eighteen terms.

2. Build a status-code table for designers. For `400`, `401`, `403`, `404`, `429`, `500`, and
   `503`, write: what it means, whose fault it is, what the user should see, and what the
   primary action on that screen should be. Keep this table. It is directly reusable in
   real design work.

3. Write 150 words explaining, to another designer, why "just show the agent's name on this
   card" is sometimes five minutes of work and sometimes two weeks.

4. Add day 7 to your flashcards. Around 103 now.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 50 min |
| Hands-on: curl, Postman, DevTools on your own product | 110 min |
| Conversation | 30 min |
| Written exercise | 30 min |
| Buffer | 10 min |
| **Total** | **~3h 50m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** Which screen did you inspect in DevTools? How many requests does it
   make, and name one field the API returns that we do not display.
2. What is the difference between a 401, a 403, and a 404, and why should the screens differ?
3. What latency did you measure, and what does that number mean for the loading state?
4. Explain an API to me as if I were a new PM.
5. What did the backend developer say would happen if you asked for one new field?

## By now you should be able to

- [ ] Explain client, server, frontend, backend, and API without hesitating
- [ ] Send a request with curl and with Postman and read the response
- [ ] Find any value inside a JSON response
- [ ] Map status codes to distinct error designs
- [ ] Open DevTools on any screen and see what data it actually has
- [ ] Ask for a specific field with a realistic sense of what you are asking for

## Resources

- [MDN: an overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) — the foundation, well written. 20 minutes.
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status) — reference for your table. 15 minutes.
- [MDN: working with JSON](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON) — read the first two sections only. 15 minutes.
- [What is an API?](https://aws.amazon.com/what-is/api/) — a good analogy-led explanation to compare against your own. 10 minutes.
- [Open-Meteo API docs](https://open-meteo.com/en/docs) — the free, no-key API from step 3. Change parameters and watch the response change. 15 minutes.
- [Chrome DevTools: inspect network activity](https://developer.chrome.com/docs/devtools/network/) — the official guide to step 4. 20 minutes.
- [Sam Newman on the BFF pattern](https://samnewman.io/patterns/architectural/bff/) — short, from the person who named it. 10 minutes.
