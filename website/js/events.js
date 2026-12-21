// Events page — next event in full (like the home page), then all other Upcoming and Previous events as cards

(async function () {
  const upcomingEl = document.getElementById('upcoming-events');
  const previousEl = document.getElementById('previous-events');

  try {
    const { upcoming, previous } = await loadEventsManifest();

    upcomingEl.innerHTML = upcoming.length
      ? renderUpcomingEvents(upcoming)
      : renderUpcomingEmpty();

    previousEl.innerHTML = previous.length
      ? previous.map((event) => renderEventCard(event, true)).join('')
      : '<p class="events-empty">Nothing here yet.</p>';
  } catch (err) {
    upcomingEl.innerHTML = '<p class="events-empty">Couldn\'t load events. Refresh to try again.</p>';
    previousEl.innerHTML = '';
    console.error(err);
  }
})();
