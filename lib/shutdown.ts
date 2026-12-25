// Winter Arc is shut down. While this is true the app sends nothing to anyone
// (no email, no push) and the public site shows a "closed" page.
// The admin panel and data export still work so the organizer can download the data.
// To bring the app back: set this to false, restore "crons" in vercel.json, and redeploy.
export const SHUT_DOWN = true;

export const SHUT_DOWN_NOTE = "Winter Arc is shut down: messages are turned off.";
