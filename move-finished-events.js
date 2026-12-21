// Moves finished events' folders from upcoming/ to previous/ — the same as the admin's
// "Move to Previous" button, so the admin lists them in the right place too.
// Run by the daily scheduled deploy (.github/workflows/deploy-pages.yml), which commits the move.
//   node move-finished-events.js
// "Finished" = the night is over on Isle of Man time (see isFinished in website/js/event-card.js).

const fs = require('fs');
const { categoryDir, eventDir, readEventDetailsRaw } = require('./lib/events-data');
const { isFinished } = require('./website/js/event-card');

function uniqueSlug(category, baseSlug) {
  let slug = baseSlug;
  for (let i = 2; fs.existsSync(eventDir(category, slug)); i += 1) slug = `${baseSlug}-${i}`;
  return slug;
}

const upcomingDir = categoryDir('upcoming');
const slugs = fs.existsSync(upcomingDir)
  ? fs.readdirSync(upcomingDir).filter((f) => fs.statSync(eventDir('upcoming', f)).isDirectory())
  : [];

const moved = [];
for (const slug of slugs) {
  const details = readEventDetailsRaw('upcoming', slug);
  if (!details || !isFinished(details)) continue;
  const to = uniqueSlug('previous', slug);
  fs.mkdirSync(categoryDir('previous'), { recursive: true });
  fs.renameSync(eventDir('upcoming', slug), eventDir('previous', to));
  moved.push(details.name);
  console.log(`Moved "${details.name}" to previous/${to}`);
}

if (!moved.length) console.log('No finished events in upcoming/');
