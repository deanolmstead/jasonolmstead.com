/* New Worlds graph data.
   Plain JS (not .json) so the page works when opened straight from your drive.
   Edit it like JSON; comments are fine here. */

window.NW_GRAPH = {
  "meta": {
    "version": 1,
    "slice": "new-order",
    "notes": "Hand-written demo graph. See data/readme.md for the schema. Nodes with status 'stub' render but don't open a page yet."
  },

  "rings": {
    "1": { "label": "Members & Projects", "edgeTypes": ["member_of", "contributed_to", "became"], "max": 6 },
    "2": { "label": "Labels & Era",             "edgeTypes": ["released_on", "signed_to", "produced", "designed", "founded"], "max": 5 },
    "3": { "label": "Scenes & Sounds",           "edgeTypes": ["adjacent", "co_owned", "played_at"], "max": 3 }
  },

  "nodes": [

    { "id": "new-order", "type": "artist", "status": "full",
      "name": "New Order", "kind": "group", "origin": "Salford, England", "active": [1980, null],
      "featuredAlbum": "power-corruption-lies", "colorFrom": "power-corruption-lies",
      "photo": "img/artists/new_order.jpg" },

    { "id": "joy-division", "type": "artist", "status": "full",
      "name": "Joy Division", "kind": "group", "origin": "Salford, England", "active": [1976, 1980],
      "featuredAlbum": "unknown-pleasures", "colorFrom": "unknown-pleasures",
      "photo": "img/artists/joy_division.jpg" },

    { "id": "electronic", "type": "artist", "status": "full",
      "name": "Electronic", "kind": "group", "origin": "Manchester, England", "active": [1988, 1999],
      "featuredAlbum": "electronic-1991", "colorFrom": "electronic-1991",
      "photo": "img/artists/electronic.jpg" },

    { "id": "the-smiths", "type": "artist", "status": "full",
      "name": "The Smiths", "kind": "group", "origin": "Manchester, England", "active": [1982, 1987],
      "featuredAlbum": "the-queen-is-dead", "colorFrom": "the-queen-is-dead",
      "photo": "img/artists/the_smiths.jpg" },

    { "id": "my-bloody-valentine", "type": "artist", "status": "full",
      "name": "My Bloody Valentine", "kind": "group", "origin": "Dublin, Ireland", "active": [1983, null],
      "featuredAlbum": "loveless", "colorFrom": "loveless",
      "photo": "img/artists/my_bloody_valentine.jpg" },

    { "id": "revenge",            "type": "artist", "status": "stub", "name": "Revenge",            "kind": "group", "active": [1989, 1993], "photo": "img/artists/revenge.jpg" },
    { "id": "the-other-two",      "type": "artist", "status": "stub", "name": "The Other Two",      "kind": "group", "active": [1990, 1999], "photo": "img/artists/the_other_two.jpg" },
    { "id": "bad-lieutenant",     "type": "artist", "status": "stub", "name": "Bad Lieutenant",     "kind": "group", "active": [2008, 2010], "photo": "img/artists/bad_lieutenant.jpg" },
    { "id": "pet-shop-boys",      "type": "artist", "status": "stub", "name": "Pet Shop Boys",      "kind": "group", "active": [1981, null], "photo": "img/artists/pet_shop_boys.jpg" },
    { "id": "happy-mondays",      "type": "artist", "status": "stub", "name": "Happy Mondays",      "kind": "group", "active": [1980, null], "photo": "img/artists/happy_mondays.jpg" },
    { "id": "the-durutti-column", "type": "artist", "status": "stub", "name": "The Durutti Column", "kind": "group", "active": [1978, null], "photo": "img/artists/the_durutti_column.jpg" },
    { "id": "a-certain-ratio",    "type": "artist", "status": "stub", "name": "A Certain Ratio",    "kind": "group", "active": [1977, null], "photo": "img/artists/a_certain_ratio.jpg" },

    { "id": "bernard-sumner",   "type": "person", "name": "Bernard Sumner" },
    { "id": "peter-hook",       "type": "person", "name": "Peter Hook" },
    { "id": "stephen-morris",   "type": "person", "name": "Stephen Morris" },
    { "id": "gillian-gilbert",  "type": "person", "name": "Gillian Gilbert" },
    { "id": "phil-cunningham",  "type": "person", "name": "Phil Cunningham" },
    { "id": "ian-curtis",       "type": "person", "name": "Ian Curtis" },
    { "id": "johnny-marr",      "type": "person", "name": "Johnny Marr" },
    { "id": "neil-tennant",     "type": "person", "name": "Neil Tennant" },
    { "id": "peter-saville",    "type": "person", "name": "Peter Saville", "role": "designer" },
    { "id": "martin-hannett",   "type": "person", "name": "Martin Hannett", "role": "producer" },
    { "id": "tony-wilson",      "type": "person", "name": "Tony Wilson", "role": "label founder" },

    { "id": "factory-records",  "type": "label", "status": "stub", "name": "Factory Records",  "origin": "Manchester, England", "active": [1978, 1992], "photo": "img/labels/factory_records.jpg" },
    { "id": "rough-trade",      "type": "label", "status": "stub", "name": "Rough Trade",      "origin": "London, England",     "active": [1978, null], "photo": "img/labels/rough_trade.jpg" },
    { "id": "creation-records", "type": "label", "status": "stub", "name": "Creation Records", "origin": "London, England",     "active": [1983, 1999], "photo": "img/labels/creation_records.jpg" },

    { "id": "the-hacienda",     "type": "place", "status": "stub", "name": "The Haçienda", "origin": "Manchester, England", "active": [1982, 1997], "photo": "img/places/the_hacienda.jpg" },

    { "id": "power-corruption-lies", "type": "album", "status": "full",
      "name": "Power, Corruption & Lies", "artist": "new-order", "year": 1983,
      "art": "img/albums/power_corruption_lies.jpg",
      "palette": { "primary": "#c7425a", "accent": "#5e7a4a", "ground": "#2a2620" },
      "tracks": [
        { "n": 1, "title": "Age of Consent",  "duration": null, "preview": null },
        { "n": 2, "title": "We All Stand",    "duration": null, "preview": null },
        { "n": 3, "title": "The Village",     "duration": null, "preview": null },
        { "n": 4, "title": "5 8 6",           "duration": null, "preview": null },
        { "n": 5, "title": "Your Silent Face","duration": null, "preview": null },
        { "n": 6, "title": "Ultraviolence",   "duration": null, "preview": null },
        { "n": 7, "title": "Ecstasy",         "duration": null, "preview": null },
        { "n": 8, "title": "Leave Me Alone",  "duration": null, "preview": null }
      ] },

    { "id": "technique",         "type": "album", "status": "stub", "name": "Technique",          "artist": "new-order",           "year": 1989, "art": "img/albums/technique.jpg",          "tracks": [] },
    { "id": "unknown-pleasures", "type": "album", "status": "stub", "name": "Unknown Pleasures",  "artist": "joy-division",        "year": 1979, "art": "img/albums/unknown_pleasures.jpg",  "tracks": [] },
    { "id": "electronic-1991",   "type": "album", "status": "stub", "name": "Electronic",         "artist": "electronic",          "year": 1991, "art": "img/albums/electronic_1991.jpg",    "tracks": [] },
    { "id": "the-queen-is-dead", "type": "album", "status": "stub", "name": "The Queen Is Dead",  "artist": "the-smiths",          "year": 1986, "art": "img/albums/the_queen_is_dead.jpg",  "tracks": [] },
    { "id": "loveless",          "type": "album", "status": "stub", "name": "Loveless",           "artist": "my-bloody-valentine", "year": 1991, "art": "img/albums/loveless.jpg",           "tracks": [] }
  ],

  "edges": [

    { "from": "bernard-sumner",  "to": "new-order",    "type": "member_of", "spans": [[1980, null]],             "role": "vocals, guitar" },
    { "from": "peter-hook",      "to": "new-order",    "type": "member_of", "spans": [[1980, 2007]],             "role": "bass" },
    { "from": "stephen-morris",  "to": "new-order",    "type": "member_of", "spans": [[1980, null]],             "role": "drums" },
    { "from": "gillian-gilbert", "to": "new-order",    "type": "member_of", "spans": [[1980, 2001], [2011, null]], "role": "keyboards" },
    { "from": "phil-cunningham", "to": "new-order",    "type": "member_of", "spans": [[2001, null]],             "role": "guitar, keyboards" },

    { "from": "ian-curtis",      "to": "joy-division", "type": "member_of", "spans": [[1976, 1980]], "role": "vocals" },
    { "from": "bernard-sumner",  "to": "joy-division", "type": "member_of", "spans": [[1976, 1980]], "role": "guitar" },
    { "from": "peter-hook",      "to": "joy-division", "type": "member_of", "spans": [[1976, 1980]], "role": "bass" },
    { "from": "stephen-morris",  "to": "joy-division", "type": "member_of", "spans": [[1976, 1980]], "role": "drums" },

    { "from": "joy-division", "to": "new-order", "type": "became", "year": 1980,
      "why": "After Ian Curtis died, the other three carried on as New Order" },

    { "from": "bernard-sumner",  "to": "electronic",     "type": "member_of", "spans": [[1988, 1999]] },
    { "from": "johnny-marr",     "to": "electronic",     "type": "member_of", "spans": [[1988, 1999]] },
    { "from": "johnny-marr",     "to": "the-smiths",     "type": "member_of", "spans": [[1982, 1987]], "role": "guitar" },
    { "from": "neil-tennant",    "to": "electronic",     "type": "contributed_to", "year": 1989, "role": "vocals, co-writer",
      "why": "Neil Tennant sang on Electronic's first single" },
    { "from": "neil-tennant",    "to": "pet-shop-boys",  "type": "member_of", "spans": [[1981, null]] },
    { "from": "peter-hook",      "to": "revenge",        "type": "member_of", "spans": [[1989, 1993]] },
    { "from": "stephen-morris",  "to": "the-other-two",  "type": "member_of", "spans": [[1990, 1999]] },
    { "from": "gillian-gilbert", "to": "the-other-two",  "type": "member_of", "spans": [[1990, 1999]] },
    { "from": "bernard-sumner",  "to": "bad-lieutenant", "type": "member_of", "spans": [[2008, 2010]] },
    { "from": "phil-cunningham", "to": "bad-lieutenant", "type": "member_of", "spans": [[2008, 2010]] },

    { "from": "power-corruption-lies", "to": "factory-records",  "type": "released_on" },
    { "from": "technique",             "to": "factory-records",  "type": "released_on" },
    { "from": "unknown-pleasures",     "to": "factory-records",  "type": "released_on" },
    { "from": "electronic-1991",       "to": "factory-records",  "type": "released_on" },
    { "from": "the-queen-is-dead",     "to": "rough-trade",      "type": "released_on" },
    { "from": "loveless",              "to": "creation-records", "type": "released_on" },

    { "from": "new-order",          "to": "factory-records", "type": "signed_to",
      "tag": "New Order's label from 1981 to 1992" },
    { "from": "happy-mondays",      "to": "factory-records", "type": "signed_to" },
    { "from": "the-durutti-column", "to": "factory-records", "type": "signed_to" },
    { "from": "a-certain-ratio",    "to": "factory-records", "type": "signed_to" },

    { "from": "tony-wilson",    "to": "factory-records",       "type": "founded",  "year": 1978 },
    { "from": "tony-wilson",    "to": "the-hacienda",          "type": "founded",  "year": 1982 },
    { "from": "new-order",      "to": "the-hacienda",          "type": "co_owned",
      "why": "New Order helped finance the Haçienda" },
    { "from": "happy-mondays",  "to": "the-hacienda",          "type": "played_at" },

    { "from": "peter-saville",  "to": "power-corruption-lies", "type": "designed" },
    { "from": "peter-saville",  "to": "unknown-pleasures",     "type": "designed" },
    { "from": "martin-hannett", "to": "unknown-pleasures",     "type": "produced" },

    { "from": "new-order", "to": "my-bloody-valentine", "type": "adjacent",
      "why": "Guitars meet the dance floor" },
    { "from": "new-order", "to": "pet-shop-boys", "type": "adjacent",
      "why": "Broken hearted synth-pop" }
  ]
};