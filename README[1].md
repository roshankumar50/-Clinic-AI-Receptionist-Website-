# CarePoint Clinic — AI Receptionist Website

This is a ready-to-customize clinic website demo with:
- responsive clinic landing page
- services, hours and FAQ sections
- AI receptionist chat UI
- one-question-at-a-time appointment conversation
- patient name/phone/email collection
- appointment form
- Node/Express backend starter
- placeholder endpoint for Google Calendar integration

## Run locally

1. Install Node.js.
2. Open a terminal in this folder.
3. Run:
   npm install
4. Run:
   npm start
5. Open:
   http://localhost:3000

## Customize

Edit `index.html` for:
- clinic name
- address
- phone
- services
- hours
- FAQs

Edit `app.js` to change the receptionist behavior.

## Make appointments real

The included `/api/appointments` endpoint validates the request but does not create a real calendar event.

For production:
1. Create a Google Cloud project.
2. Enable Google Calendar API.
3. Configure OAuth/service-account access for the clinic calendar.
4. Store credentials in environment variables, never in browser JavaScript.
5. In `server.js`, check the requested time against the calendar before creating the event.
6. Return a confirmation only after Google Calendar confirms the event.

Important: Do not put Google API secrets, service-account private keys, or other credentials in `index.html` or `app.js`.

## Production AI

For a real AI receptionist, replace the demo `answer()` function with a server-side AI call and give it the clinic knowledge base as its approved source of truth. Keep calendar operations server-side and require explicit date/time confirmation before booking.
