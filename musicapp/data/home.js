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
        { name: "Gang of Four",   photo: "img/artists/gang_of_four.jpg" }
      ],
      artists: ["Joy Division", "The Cure", "Gang of Four", "The Smiths", "Public Image Ltd"] },

    { id: "shoegaze", name: "Shoegaze Essentials", color: "#b8338c",
      faces: [
        { name: "Slowdive",            photo: "img/artists/slowdive.jpg" },
        { name: "My Bloody Valentine", photo: "img/artists/my_bloody_valentine.jpg" },
        { name: "Lush",       photo: "img/artists/lush.jpg" }
      ],
      artists: ["My Bloody Valentine", "Slowdive", "Lush", "Cocteau Twins", "Ride"] },

    { id: "thrilljockey", name: "Best of Thrill Jockey", color: "#609f97",
      faces: [
        { name: "The Sea and Cake", photo: "img/artists/sea_and_cake.jpg" },
        { name: "Tortoise",   photo: "img/artists/tortoise.jpg" },
        { name: "Isotope 217",       photo: "img/artists/isotope_217.jpg" }
      ],
      artists: ["Tortoise", "The Sea and Cake", "Isotope 217", "Trans Am", "Stereolab"] },

    { id: "shoegaze", name: "Shoegaze Essentials", color: "#b8338c",
      faces: [
        { name: "Slowdive",            photo: "img/artists/slowdive.jpg" },
        { name: "My Bloody Valentine", photo: "img/artists/my_bloody_valentine.jpg" },
        { name: "Lush",       photo: "img/artists/lush.jpg" }
      ],
      artists: ["My Bloody Valentine", "Slowdive", "Lush", "Cocteau Twins", "Ride"] }

  ],

  // YOUR RECENT mixtapes
  // covers: left, center, right. color shows while an image loads or if it's missing.
  mixtapes: [
    { id: "new-order-vibes", name: "New Order Vibes", songs: 26, length: "2h 8m",
      covers: [
        { art: "img/albums/unknown_pleasures.jpg", color: "#111" },
        { art: "img/albums/movement.jpg",          color: "#9fd6e2" },
        { art: "img/albums/preoccupations.jpg",         color: "#3e7abe" }
      ] },

    { id: "walls-of-fuzz", name: "Walls of Fuzz + Other Weirdness", songs: 39, length: "3h 42m",
      covers: [
        { art: "img/albums/fantasy_country.jpg", color: "#6fb7a4" },
        { art: "img/albums/mbv.jpg",          color: "#d8337f" },
        { art: "img/albums/see_through_you.jpg",   color: "#c2306e" }
      ] },

    // PLACEHOLDER (cropped off the comp)
    { id: "sunday-morning", name: "Sunday Morning Jams", songs: 13, length: "52m",
      covers: [
        { art: "img/albums/until_the_hunter.jpg",  color: "#4f8f80" },
        { art: "img/albums/dont_shy_away.jpg",         color: "#6b5c9e" },
        { art: "img/albums/power_corruption_lies.jpg", color: "#6d6450" }
      ] },

    { id: "fire-light", name: "Fire Light Slow Dance", songs: 21, length: "1h 47m",
      covers: [
        { art: "img/albums/greater_wings.jpg", color: "#111" },
        { art: "img/albums/way_out_weather.jpg",          color: "#9fd6e2" },
        { art: "img/albums/so_tonight.jpg",         color: "#3e7abe" }
      ] }

  ],

  // ALBUMS ON heavy rotation
  albums: [
    { id: "inlet",        name: "Inlet",        artist: "Hum",      art: "img/albums/inlet.jpg",        color: "#897cac" },
    { id: "until-the-hunter", name: "Until the Hunter", artist: "Hope Sandoval & The Warm Inventions", art: "img/albums/until_the_hunter.jpg", color: "#4f8f80" },
    { id: "loveless",         name: "Bridge Over Cumberland",         artist: "Mad Honey", art: "img/albums/bridge_over_cumberland.jpg",       color: "#d8337f" },
    { id: "unclouded",         name: "Unclouded",         artist: "Melody's Echo Chamber", art: "img/albums/unclouded.jpg",       color: "#d8337f" },
    { id: "loveless",         name: "Loveless",         artist: "My Bloody Valentine", art: "img/albums/loveless.jpg",       color: "#d8337f" }
  ],

  // what the mini player shows on load
  nowPlaying: { title: "Age of Consent", artist: "New Order", art: "img/albums/power_corruption_lies.jpg", color: "#6d6450", progress: 28 }
};
