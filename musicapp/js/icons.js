/* ==========================================================
   New Worlds / Icons
   Every icon lives here, once, as a <symbol>. Load this right after <body>
   on every page and it drops the set into the page.
   Use one in HTML or JS with: <svg class="icon"><use href="#i-play"/></svg>
   (add class "icon-fill" for the solid ones: play, pause, next, more)
   To change an icon, swap the paths inside its <symbol>; every page updates.
   ========================================================== */

document.body.insertAdjacentHTML("afterbegin",
'<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
  '<symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.6v14.8a.8.8 0 0 0 1.2.7l12-7.4a.8.8 0 0 0 0-1.4l-12-7.4A.8.8 0 0 0 7 4.6z"/></symbol>' +
  '<symbol id="i-pause" viewBox="0 0 24 24"><rect x="5.5" y="4" width="4.5" height="16" rx="1"/><rect x="14" y="4" width="4.5" height="16" rx="1"/></symbol>' +
  '<symbol id="i-next" viewBox="0 0 24 24"><path d="M2 5.6v12.8a.7.7 0 0 0 1.1.6l8.9-6.4a.7.7 0 0 0 0-1.2L3.1 5a.7.7 0 0 0-1.1.6zM12 5.6v12.8a.7.7 0 0 0 1.1.6l8.9-6.4a.7.7 0 0 0 0-1.2L13.1 5a.7.7 0 0 0-1.1.6z"/></symbol>' +
  '<symbol id="i-chevron" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>' +
  '<symbol id="i-back" viewBox="0 0 24 24"><path d="M20 12H4M10 6l-6 6 6 6"/></symbol>' +
  '<symbol id="i-broadcast" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13"/></symbol>' +
  '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3.5 10.6 12 3.8l8.5 6.8V20a1 1 0 0 1-1 1H15v-6.2H9V21H4.5a1 1 0 0 1-1-1z" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="i-library" viewBox="0 0 24 24"><path d="M5 4v16M9.5 4v16M14 4.5c3.9 0 6.5 3.3 6.5 7.5s-2.6 7.5-6.5 7.5"/><circle cx="16" cy="12" r="1.4" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="i-discovery" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></symbol>' +
  '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></symbol>' +
  '<symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M16 4h4v4M4 19 20 4M20 16v4h-4M14.5 14.5 20 20M4 5l5 5"/></symbol>' +
  '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
  '<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>' +
  '<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M10.5 17h3"/></symbol>' +
  '<symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></symbol>' +
  '<symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/><circle cx="9" cy="8" r="2.4" fill="currentColor" stroke="none"/><circle cx="15" cy="16" r="2.4" fill="currentColor" stroke="none"/></symbol>' +
'</svg>');
