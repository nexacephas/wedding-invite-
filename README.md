# wedding-invite-

Mobile-first wedding invitation site built with React, Vite, and plain CSS.

## Run locally

```sh
npm install
npm run dev
```

Couple details and content are configured in `src/config.js`. Add the music file at
`public/song.mp3`; playback is optional if the file is not present.

The order of the day and photo order unlock at midnight on `weddingDate` using the
configured `timezoneOffset`, then hide after `lockHoursAfter`. Add `?preview=1` to the
site URL to preview both sections without waiting for the unlock date.

To check the date states locally, temporarily set `weddingDate` in `src/config.js`:

- Set it to a future date for the locked cards and countdown.
- Set it to today's date (in the configured timezone) for the active sections.
- Set it to a past date for the expired thank-you message.

The event time boundaries also have focused tests: `node --test src/utils/eventTime.test.js`.

## Connecting RSVP to Google Sheets

Set `rsvpEndpoint` in `src/config.js` to a deployed Google Apps Script web app URL. For
example, a script can append each JSON reply to a sheet:

```js
function doPost(event) {
  const reply = JSON.parse(event.postData.contents);
  const sheet = SpreadsheetApp.openById('YOUR_SHEET_ID').getSheetByName('RSVPs');
  sheet.appendRow([reply.timestamp, reply.name, reply.attending, reply.guests]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Deploy the script as a web app, choose who can access it, then paste its deployment URL
into `rsvpEndpoint`. The browser sends the JSON body as `text/plain` to avoid a CORS
preflight, and Apps Script can parse it from `event.postData.contents`. The deployment
must allow requests from the site origin; otherwise the browser will report a CORS error
and the RSVP form will show its retry option.
