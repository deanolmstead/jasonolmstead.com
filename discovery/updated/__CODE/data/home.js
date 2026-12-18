/* New Worlds / Home data.
   Plain JS (not .json) so the page works when opened straight from your drive.
   Edit copy, colors and image paths here; js/home.js builds the cards from it.
   Images follow img/artists/name_here.jpg and img/albums/name_here.jpg.
   A missing image just shows the tint color, so placeholders are safe.
   Items marked PLACEHOLDER are stand-ins for what's cropped off the comp: rename freely. */

window.NW_HOME = {

  user: { name: "J", photo: "img/profile_j.jpg" },

  // line under the greeting
  lead: "New Order leads to 12 connections",

  // CONNECTED deep cuts
  // faces: left, center, right photos on the card. artists: the line under the title.
  stations: [
    { id: "post-punk", name: "80s Post-Punk Classics", color: "#4c6fd6",
      faces: [
        { name: "The Cure",     photo: "img/artists/the_cure.jpg" },
        { name: "Joy Division", photo: "img/artists/joy_division.jpg" },
        { name: "The Smiths",   photo: "img/artists/the_smiths.jpg" }
      ],
      artists: ["Joy Division", "The Cure", "Gang of Four", "The Smiths", "Public Image Ltd"] },

    { id: "shoegaze", name: "Shoegaze Essentials", color: "#b8338c",
      faces: [
        { name: "Slowdive",            photo: "img/artists/slowdive.jpg" },
        { name: "My Bloody Valentine", photo: "img/artists/my_bloody_valentine.jpg" },
        { name: "Cocteau Twins",       photo: "img/artists/cocteau_twins.jpg" }
      ],
      artists: ["My Bloody Valentine", "Slowdive", "Cocteau Twins", "Ride", "Lush"] },

    // PLACEHOLDER (the comp shows 3 dots, only 2 stations visible)
    { id: "madchester", name: "Madchester Nights", color: "#8fae2e",
      faces: [
        { name: "The Stone Roses", photo: "img/artists/the_stone_roses.jpg" },
        { name: "Happy Mondays",   photo: "img/artists/happy_mondays.jpg" },
        { name: "808 State",       photo: "img/artists/808_state.jpg" }
      ],
      artists: ["Happy Mondays", "The Stone Roses", "808 State", "Inspiral Carpets", "The Charlatans"] }
  ],

  // YOUR RECENT mixtapes
  // covers: left, center, right. color shows while an image loads or if it's missing.
  mixtapes: [
    { id: "new-order-vibes", name: "New Order Kinda Vibes", songs: 26, length: "2h 8m",
      covers: [
        { art: "img/albums/unknown_pleasures.jpg", color: "#111" },
        { art: "img/albums/movement.jpg",          color: "#9fd6e2" },
        { art: "img/albums/technique.jpg",         color: "#2f6fbf" }
      ] },

    { id: "walls-of-fuzz", name: "Walls of Fuzz + Other Weirdness", songs: 39, length: "3h 42m",
      covers: [
        { art: "img/albums/going_blank_again.jpg", color: "#6fb7a4" },   // PLACEHOLDER name
        { art: "img/albums/loveless.jpg",          color: "#d8337f" },
        { art: "img/albums/souvlaki.jpg",          color: "#c2306e" }    // PLACEHOLDER name
      ] },

    // PLACEHOLDER (cropped off the comp)
    { id: "sunday-morning", name: "Sunday Morning Haze", songs: 13, length: "52m",
      covers: [
        { art: "img/albums/until_the_hunter.jpg",  color: "#4f8f80" },
        { art: "img/albums/pygmalion.jpg",         color: "#6b5c9e" },
        { art: "img/albums/power_corruption_lies.jpg", color: "#6d6450" }
      ] }
  ],

  // ALBUMS ON heavy rotation
  albums: [
    { id: "pygmalion",        name: "Pygmalion",        artist: "Slowdive",      art: "img/albums/pygmalion.jpg",        color: "#6b5c9e" },   // PLACEHOLDER
    { id: "until-the-hunter", name: "Until the Hunter", artist: "Hope Sandoval & The Warm Inventions", art: "img/albums/until_the_hunter.jpg", color: "#4f8f80" },
    { id: "loveless",         name: "Loveless",         artist: "My Bloody Valentine", art: "img/albums/loveless.jpg",       color: "#d8337f" }
  ],

  // what the mini player shows on load
  nowPlaying: { title: "Age of Consent", artist: "New Order", art: "img/albums/power_corruption_lies.jpg", color: "#6d6450", progress: 28 }
};
