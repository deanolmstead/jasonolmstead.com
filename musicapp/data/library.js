/* New Worlds / Library data.
   Plain JS (not .json) so the page works when opened straight from your drive.
   Mixtapes and stations come from data/home.js, so they only live in one place.
   Images follow img/artists/name_here.jpg and img/albums/name_here.jpg;
   a missing image just shows its color. Items marked PLACEHOLDER are stand-ins: rename freely. */

window.NW_LIBRARY = {

  // SONGS YOU'VE HAD on repeat
  onRepeat: [
    { title: "Age of Consent", artist: "New Order",           art: "img/albums/power_corruption_lies.jpg", color: "#6d6450" },
    { title: "Soon",           artist: "my bloody valentine", art: "img/albums/loveless.jpg",              color: "#d8337f" },
    { title: "Skin & Bones",   artist: "The Sundays",         art: "img/albums/static_and_silence.jpg",    color: "#5a5f66" },   // PLACEHOLDER art name
    { title: "Alison",         artist: "Slowdive",            art: "img/albums/souvlaki.jpg",              color: "#c2306e" },   // PLACEHOLDER
    { title: "Eyes Closed",    artist: "Melody's Echo Chamber", art: "img/albums/unclouded.jpg",           color: "#cfe3d3" }    // PLACEHOLDER
  ],

  // WHAT YOU'VE been spinning: the Artists and Albums tabs
  // (Mixtapes and Stations tabs use NW_HOME.mixtapes / NW_HOME.stations)
  // artists: "last" is the last song you played by them
  artists: [
    { name: "Melody's Echo Chamber",    last: "Eyes Closed",      photo: "img/artists/melodys_echo_chamber.jpg",    color: "#cfe3d3" },
    { name: "Unknown Mortal Orchestra", last: "Little Blu House", photo: "img/artists/unknown_mortal_orchestra.jpg", color: "#8a9aa8" },
    { name: "New Order",                last: "Age of Consent",   photo: "img/artists/new_order.jpg",               color: "#6d6450" },
    { name: "My Bloody Valentine",      last: "Soon",             photo: "img/artists/my_bloody_valentine.jpg",     color: "#d8337f" },
    { name: "Slowdive",                 last: "Alison",           photo: "img/artists/slowdive.jpg",                color: "#6b5c9e" },
    { name: "The Sundays",              last: "Skin & Bones",     photo: "img/artists/the_sundays.jpg",             color: "#5a5f66" },
    { name: "Tortoise",                 last: "Glass Museum",     photo: "img/artists/tortoise.jpg",                color: "#4b6072" },
  ],

  albums: [
    { name: "Eyes Closed",              artist: "Melody's Echo Chamber", art: "img/albums/unclouded.jpg",           color: "#cfe3d3" },
    { name: "Little Blu House",         artist: "Unknown Mortal Orchestra", art: "img/albums/unknown_mortal_orchestra.jpg",   color: "#8a9aa8" },
    { name: "Loveless",                 artist: "My Bloody Valentine",   art: "img/albums/loveless.jpg",              color: "#d8337f" },
    { name: "Power, Corruption & Lies", artist: "New Order",             art: "img/albums/power_corruption_lies.jpg", color: "#6d6450" },
    { name: "Souvlaki",                 artist: "Slowdive",              art: "img/albums/souvlaki.jpg",              color: "#c2306e" },
    { name: "Until the Hunter",         artist: "Hope Sandoval & The Warm Inventions", art: "img/albums/until_the_hunter.jpg", color: "#4f8f80" }
  ]
};
