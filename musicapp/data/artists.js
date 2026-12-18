/* New Worlds / Artist pages data.
   Plain JS (not .json) so the page works when opened straight from your drive.
   One entry per artist, keyed by the id in the URL: artist.html?artist=new-order
   data/graph.js supplies the basics (name, photo, origin), so an entry here only needs
   what you want to add or change. Some below are just albums for now.

   hero     big photo at the top (fades into the tint)
   accent   the play button color
   tint     the page color behind everything (pull it from the hero photo or a key album)
   albums   shown in this order (oldest first); "Sort" flips to A to Z.
            No art yet? Leave "art" off (or point it at a missing file) and the
            tile shows a placeholder sleeve with the name + year.
   Images follow img/artists/name_here.jpg and img/albums/name_here.jpg. */

window.NW_ARTISTS = {

  "new-order": {
    name: "New Order",
    hero: "img/artists/new_order_hero.jpg",
    accent: "#a3333b",
    tint: "#4a3343",
    following: true,
    bio: "New Order are a Manchester band formed in 1980 after the break-up of Joy Division.",
    more: "Bernard Sumner, Peter Hook and Stephen Morris carried on as New Order after Ian Curtis died, adding Gillian Gilbert on keyboards. Mixing post-punk with the electronic dance music they found in New York clubs, they became one of Factory Records' defining acts.",
    albums: [
      { name: "Movement",                   year: 1981, art: "img/albums/movement.jpg",              color: "#9fd6e2" },
      { name: "Power, Corruption and Lies", year: 1983, art: "img/albums/power_corruption_lies.jpg", color: "#6d6450" },
      { name: "Low Life",                   year: 1985, art: "img/albums/low_life.jpg",              color: "#2b2b2b" },
      { name: "Brotherhood",                year: 1986, art: "img/albums/brotherhood.jpg",           color: "#5b6175" },
      { name: "Technique",                  year: 1989, art: "img/albums/technique.jpg",             color: "#c43b8f" },
      { name: "Republic",                   year: 1993, art: "img/albums/republic.jpg",              color: "#3d6ea8" },
      { name: "Get Ready",                  year: 2001, art: "img/albums/get_ready.jpg",             color: "#cfc9c4" },
      { name: "Music Complete",             year: 2015, art: "img/albums/music_complete.jpg",        color: "#d9d4cc" }
    ]
  },

  "tortoise": {
    name: "Tortoise",
    hero: "img/artists/tortoise_hero.jpg",
    accent: "#3b67d1",
    tint: "#4b6072",
    following: false,
    bio: "Tortoise is an American post-rock band formed in Chicago, Illinois, in 1990.",
    more: "Built around two drummers, vibraphone and studio editing, the band blends jazz, dub, krautrock and minimalism into long instrumental pieces.",
    albums: [
      { name: "Tortoise",                          year: 1994, art: "img/albums/tortoise.jpg",                   color: "#b48a62" },
      { name: "Millions Now Living Will Never Die", year: 1996, art: "img/albums/millions_now_living.jpg",      color: "#c7d6e4" },
      { name: "TNT",                               year: 1998, art: "img/albums/tnt.jpg",                        color: "#eeeeee" },
      { name: "Standards",                         year: 2001, art: "img/albums/standards.jpg",                  color: "#d99a2b" },
      { name: "It's All Around You",               year: 2004, art: "img/albums/its_all_around_you.jpg",         color: "#3b6f9a" },
      { name: "Beacons of Ancestorship",           year: 2009, art: "img/albums/beacons_of_ancestorship.jpg",    color: "#c9343d" }
    ]
  },

  /* ---------- albums only for now (photo + colors come from graph.js) ---------- */

  "joy-division": {
    bio: "Joy Division were a post-punk band formed in Salford in 1976.",
    albums: [
      { name: "Unknown Pleasures", year: 1979, art: "img/albums/unknown_pleasures.jpg", color: "#111111" },
      { name: "Closer",            year: 1980, art: "img/albums/closer.jpg" },
      { name: "Still",             year: 1981, art: "img/albums/still.jpg" },
      { name: "Substance",         year: 1988, art: "img/albums/substance_jd.jpg" }
    ]
  },

  "electronic": {
    bio: "Electronic was the duo of Bernard Sumner and Johnny Marr, formed in Manchester in 1988.",
    albums: [
      { name: "Electronic",         year: 1991, art: "img/albums/electronic_1991.jpg" },
      { name: "Raise the Pressure", year: 1996, art: "img/albums/raise_the_pressure.jpg" },
      { name: "Twisted Tenderness", year: 1999, art: "img/albums/twisted_tenderness.jpg" }
    ]
  },

  "the-smiths": {
    bio: "The Smiths were a Manchester band formed in 1982 by Morrissey and Johnny Marr.",
    albums: [
      { name: "The Smiths",                year: 1984, art: "img/albums/the_smiths.jpg" },
      { name: "Meat Is Murder",            year: 1985, art: "img/albums/meat_is_murder.jpg" },
      { name: "The Queen Is Dead",         year: 1986, art: "img/albums/the_queen_is_dead.jpg" },
      { name: "Strangeways, Here We Come", year: 1987, art: "img/albums/strangeways_here_we_come.jpg" }
    ]
  },

  "my-bloody-valentine": {
    bio: "My Bloody Valentine are an Irish-English band formed in Dublin in 1983.",
    albums: [
      { name: "Isn't Anything", year: 1988, art: "img/albums/isnt_anything.jpg" },
      { name: "Loveless",       year: 1991, art: "img/albums/loveless.jpg", color: "#d8337f" },
      { name: "m b v",          year: 2013, art: "img/albums/mbv.jpg" }
    ]
  },

  "revenge": {
    albums: [
      { name: "One True Passion", year: 1990, art: "img/albums/one_true_passion.jpg" }
    ]
  },

  "the-other-two": {
    albums: [
      { name: "The Other Two & You", year: 1993, art: "img/albums/the_other_two_and_you.jpg" },
      { name: "Super Highways",      year: 1999, art: "img/albums/super_highways.jpg" }
    ]
  },

  "bad-lieutenant": {
    albums: [
      { name: "Never Cry Another Tear", year: 2009, art: "img/albums/never_cry_another_tear.jpg" }
    ]
  },

  "pet-shop-boys": {
    albums: [
      { name: "Please",       year: 1986, art: "img/albums/please.jpg" },
      { name: "Actually",     year: 1987, art: "img/albums/actually.jpg" },
      { name: "Introspective", year: 1988, art: "img/albums/introspective.jpg" },
      { name: "Behaviour",    year: 1990, art: "img/albums/behaviour.jpg" },
      { name: "Very",         year: 1993, art: "img/albums/very.jpg" }
    ]
  },

  "happy-mondays": {
    albums: [
      { name: "Bummed",                            year: 1988, art: "img/albums/bummed.jpg" },
      { name: "Pills 'n' Thrills and Bellyaches",  year: 1990, art: "img/albums/pills_n_thrills.jpg" },
      { name: "Yes Please!",                       year: 1992, art: "img/albums/yes_please.jpg" }
    ]
  },

  "the-durutti-column": {
    albums: [
      { name: "The Return of the Durutti Column", year: 1980, art: "img/albums/return_of_the_durutti_column.jpg" },
      { name: "LC",                               year: 1981, art: "img/albums/lc.jpg" },
      { name: "Another Setting",                  year: 1983, art: "img/albums/another_setting.jpg" }
    ]
  },

  "a-certain-ratio": {
    albums: [
      { name: "To Each...",                year: 1981, art: "img/albums/to_each.jpg" },
      { name: "Sextet",                    year: 1982, art: "img/albums/sextet.jpg" },
      { name: "I'd Like to See You Again", year: 1982, art: "img/albums/id_like_to_see_you_again.jpg" }
    ]
  }
};
