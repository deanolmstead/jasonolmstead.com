/* ==========================================================
   New Worlds / Discovery
   Flow: search > suggestions > inner ring > open rings
         > focus a ring > reveal a connection > artist page

   All visual states are attributes on #discovery and #app.
   This file only sets them and renders markup from data/graph.js.
   ========================================================== */

var NW = {
  graph: null,    // data/graph.js
  byId: {},       // node lookup
  seed: null,     // id of the artist in the center
  rings: null     // { 1: [...], 2: [...], 3: [...] } built from the graph
};

// where each ring's nodes start on the circle, in degrees (offset so rings don't line up)
/*var RING_START = { 1: -90, 2: -54, 3: -20 };*/
var RING_START = { 1: -90, 2: -54, 3: -90 };


// small inline icons, drawn with currentColor so CSS sets their color
var ICON = {
  close:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>'
};


/* ---------- boot ---------- */

$(function () {
  NW.graph = window.NW_GRAPH;   // from data/graph.js
  $.each(NW.graph.nodes, function (i, n) { NW.byId[n.id] = n; });
  bindEvents();

  // deep link: index.html?artist=new-order (or /musicapp/?artist=new-order)
  var start = new URLSearchParams(location.search).get("artist");
  if (start && NW.byId[start]) pickArtist(start);
});


/* ---------- state ---------- */

function setStage(stage, ring) {
  if (stage !== "connection") $(".node, .link").removeClass("is-on");   // clear any selected connection
  $("#discovery").attr({ "data-stage": stage, "data-ring": ring || "" });
}


/* ---------- events ---------- */

function bindEvents() {

  // 1. typing shows suggestions
  $("#search").on("input", function () {
    var q = $(this).val().trim();
    if (!q) return resetSearch();       // X or deleting all the text starts over
    renderSuggestions(q);
    setStage("typing");
  });

  // enter or the search button picks the best match
  $("#search").on("keydown", function (e) {
    if (e.key === "Enter") submitSearch();
  });
  $("#search-go").on("click", submitSearch);

  // 2. picking a suggestion seeds the orbit
  $("#suggestions").on("click", ".suggestion", function () {
    pickArtist($(this).data("id"));
  });

  // 3. center: first tap opens the rings and then ring 1; later taps step back out of a focused ring
  $("#center").on("click", function () {
    if ($("#discovery").attr("data-stage") === "inner") return openRings();
    setStage("rings");
  });

  // 4. tap a ring band to focus it (first tap anywhere opens the rings, same as the center)
  $(".ring").on("click", function () {
    if ($("#discovery").attr("data-stage") === "inner") return openRings();
    focusRing($(this).data("ring"));
  });

  // 5. tap a node to reveal the connection
  $("#nodes").on("click", ".node", function () {
    showConnection($(this).data("id"));
  });

  // card buttons
  $("#card").on("click", "[data-action='back']", function () {
    focusRing($("#discovery").attr("data-ring"));
  });
  $("#card").on("click", "[data-action='artist']", function () {
    showArtist($(this).data("id"));
  });

  // artist page buttons
  $("#artist").on("click", "[data-action='back']", function () {
    $("#app").attr("data-view", "discovery");
  });
  $("#artist").on("click", "[data-action='discovery']", function () {
    $("#app").attr("data-view", "discovery");
    pickArtist($(this).data("id"));
  });
}


/* ---------- 1. search ---------- */

function renderSuggestions(q) {
  var query = q.toLowerCase();

  var matches = $.grep(NW.graph.nodes, function (n) {
    return n.type === "artist" && n.name.toLowerCase().indexOf(query) > -1;
  });

  // names that start with the query (ignoring "The") come first
  matches.sort(function (a, b) {
    return startsWith(a, query) - startsWith(b, query) || a.name.localeCompare(b.name);
  });

  var html = $.map(matches.slice(0, 6), function (n) {
    var name = n.name.replace(new RegExp("(" + escapeRegExp(q) + ")", "i"), "<mark>$1</mark>");
    return '<li><button class="suggestion" data-id="' + n.id + '">' +
             avatar(n) +
             '<span>' + name + '<small>' + meta(n) + '</small></span>' +
           '</button></li>';
  }).join("");

  $("#suggestions").html(html || '<li class="suggestion is-empty"><small>No artists yet for "' + q + '"</small></li>');
}

// best match for whatever's typed; empty field just puts the cursor in it
function submitSearch() {
  var q = $("#search").val().trim();
  if (!q) return $("#search").trigger("focus");

  renderSuggestions(q);
  var first = $("#suggestions .suggestion[data-id]").first();
  if (first.length) pickArtist(first.data("id"));
  else setStage("typing");          // nothing found: keep the "No artists" message showing
}

function startsWith(n, q) {
  var name = n.name.toLowerCase().replace(/^the /, "");
  return name.indexOf(q) === 0 || n.name.toLowerCase().indexOf(q) === 0 ? 0 : 1;
}


/* ---------- 2. seed the orbit ---------- */

function pickArtist(id) {
  var name = NW.byId[id].name;
  NW.seed = id;
  NW.rings = buildRings(id);
  $("#search").val(name).blur();

  // let the page know who's in the center: data-seed for CSS, text for any .seed-name / .seed-possessive
  $("#discovery").attr("data-seed", id);
  $(".seed-name").text(name);
  $(".seed-possessive").text(name + (/s$/i.test(name) ? "\u2019" : "\u2019s"));   // New Order's / The Smiths'

  renderOrbit();
  setStage("inner");
}


/* ---------- reset: back to the empty "Find connections" state ---------- */

function resetSearch() {
  NW.seed = null;
  NW.rings = null;
  $("#discovery").attr("data-seed", "");          // title flips back to "Find connections"
  $(".seed-name, .seed-possessive").text("");
  $("#center, #nodes, #links, #card").empty();    // clear the orbit and the card
  setStage("search");
}


/* ---------- 3. open the rings ----------
   All three rings draw in, then the closest ring (1) shows its connections.
   RING1_DELAY matches the rings' draw-in so the faces arrive right after. */

var RING1_DELAY = 450;

function openRings() {
  setStage("rings");
  setTimeout(function () {
    if ($("#discovery").attr("data-stage") === "rings") focusRing(1);   // skip if they've moved on (searched, tapped a ring)
  }, RING1_DELAY);
}


/* ---------- 4. focus a ring ---------- */

function focusRing(ring) {
  var label = NW.graph.rings[ring].label;
  var count = NW.rings[ring].length;
  $("#ring-label").html(
  '<b class="ring-label-name">' + label + '</b>' +
  '<span class="ring-label-count">' + count + ' connection' + (count === 1 ? '' : 's') + '</span>'
);
  $(".node, .link").removeClass("is-on");
  setStage("ring", ring);
}


/* ---------- 5. reveal a connection ---------- */

function showConnection(id) {
  var entry = findEntry(id);
  var node = NW.byId[id];
  var seed = NW.byId[NW.seed];

  $(".node, .link").removeClass("is-on");
  $('.node[data-id="' + id + '"], .link[data-id="' + id + '"]').addClass("is-on");

  // path: seed > via > target
  var path = '<li>' + seed.name + '</li>';
  if (entry.via.length) path += '<li class="is-via">' + viaNames(entry.via) + '</li>';
  path += '<li>' + node.name + '</li>';

  var canOpen = node.type === "artist";

  /*$("#card").html(
    '<div class="card-head">' + avatar(node) +
    '<div class="card-head-text">' +
    '<p class="card-eyebrow">Ring ' + entry.ring + ' · ' + NW.graph.rings[entry.ring].label + '</p>' +
    '<h2 class="card-title">' + node.name + '</h2>' +
    (entry.via.length ? '<p class="card-via">' + viaNames(entry.via) + '</p>' : '') +
    '</div>' +
    '</div>' +
    '<ol class="card-path">' + path + '</ol>' +
    '<p class="card-why">' + entry.why + '</p>' +
    '<div class="card-actions">' +
      '<button class="btn" data-action="back">Back</button>' +
      (canOpen ? '<button class="btn btn-primary" data-action="artist" data-id="' + id + '">Go to ' + node.name + '</button>' : '') +
    '</div>'
  );*/
  /* Removed extra text from cards.
     X closes back to the ring; the expand arrow opens the artist page (artists only, not labels or places) */
  $("#card").html(
    '<button class="card-close" data-action="back" aria-label="Close">' + ICON.close + '</button>' +
    '<div class="card-head">' +
      avatar(node) +
      '<div class="card-head-text">' +
        '<p class="card-eyebrow">' + NW.graph.rings[entry.ring].label + '</p>' +
        '<h2 class="card-title">' + node.name + '</h2>' +
        /* line 3: via names sit in a span so a long line can drift (see fitVia).
           Always drawn so every card is the same height (see cardLine for the fallbacks). */
        '<p class="card-via"><span>' + cardLine(entry) + '</span></p>' +
      '</div>' +
      (canOpen ? '<button class="card-open" data-action="artist" data-id="' + id + '" aria-label="Go to ' + node.name + '">' + ICON.expand + '</button>' : '') +
    '</div>'
  );

  fitVia();
  setStage("connection", entry.ring);
}

/* CARD LINE 3, first one that exists:
   1. via names ("Bernard Sumner & Phil Cunningham")
   2. a short "tag" on the edge in graph.js (optional, wins over why)
   3. the edge's "why" sentence
   4. a blank space, so the card keeps its height */
function cardLine(entry) {
  if (entry.via.length) return viaNames(entry.via);
  return entry.tag || entry.why || '&nbsp;';
}

/* LONG VIA LINE: if the names don't fit on one line, add .is-long to .card-via
   (CSS fades the right edge and drifts the text) and set --shift to how far
   it needs to slide to show the end. */
function fitVia() {
  var p = $("#card .card-via")[0];
  if (!p) return;
  var over = p.firstChild.scrollWidth - p.clientWidth;
  $(p).toggleClass("is-long", over > 0);
  p.style.setProperty("--shift", (over > 0 ? -over : 0) + "px");
}
$(window).on("resize", fitVia);


/* ---------- 6. artist page ---------- */

function showArtist(id) {
  var n = NW.byId[id];
  var album = NW.byId[n.featuredAlbum];
  var palette = (album && album.palette) || {};

  var albumHtml = album
    ? '<h2>Featured album</h2>' +
      '<div class="album">' +
        '<div class="album-art"><img src="' + album.art + '" alt="" onerror="this.remove()"></div>' +
        '<div><b>' + album.name + '</b><small>' + album.year + '</small></div>' +
      '</div>'
    : '';

  $("#artist")
    .css({ "--hero": palette.primary || "", "--ground": palette.ground || "", "--accent": palette.accent || "" })
    .html(
      '<header class="artist-hero">' +
        '<button class="artist-back" data-action="back">‹ Discovery</button>' +
        avatar(n) +
        '<h1>' + n.name + '</h1>' +
        '<p class="artist-meta">' + meta(n) + '</p>' +
        '<div class="artist-actions">' +
          '<button class="btn">Follow</button>' +
          '<button class="btn btn-primary" data-action="discovery" data-id="' + id + '">Discovery</button>' +
          '<button class="btn">Stations</button>' +
        '</div>' +
      '</header>' +
      '<div class="artist-body">' + albumHtml +
        (n.status === "stub" ? '<p class="stub-note">More on ' + n.name + ' coming soon.</p>' : '') +
      '</div>'
    );

  $("#app").attr("data-view", "artist");
  window.scrollTo(0, 0);
}


/* ==========================================================
   RENDERING
   ========================================================== */

function renderOrbit() {
  $("#center").html(avatar(NW.byId[NW.seed]));

  var nodes = "", links = "";

  $.each([1, 2, 3], function (_, ring) {
    var list = NW.rings[ring];
    var step = 360 / Math.max(list.length, 1);

    $.each(list, function (i, entry) {
      var n = NW.byId[entry.id];
      var angle = RING_START[ring] + i * step;
      var x = Math.cos(angle * Math.PI / 180);                          // -1 far left ... 1 far right
      var side = x > 0.5 ? "right" : x < -0.5 ? "left" : "center";     // labels lean inward near the edges
      var vars = 'style="--angle:' + angle + 'deg; --i:' + i + '"';
      var attrs = 'data-id="' + n.id + '" data-ring="' + ring + '" ' + vars;

      nodes += '<button class="node" ' + attrs + ' data-side="' + side + '" data-type="' + n.type + '" data-status="' + (n.status || "") + '">' +
                 avatar(n) +
                 '<span class="node-name">' + n.name + '</span>' +
               '</button>';

      links += '<div class="link" ' + attrs + '><span class="link-line"></span></div>';
    });
  });

  $("#nodes").html(nodes);
  $("#links").html(links);
}

// circle with initials; a photo covers it when the file exists
function avatar(n) {
  var img = (n.photo || n.art) ? '<img src="' + (n.photo || n.art) + '" alt="" onerror="this.remove()">' : '';
  // data-type (artist, label, place...) lets CSS shape avatars anywhere they appear, like the card
  return '<span class="avatar" data-type="' + n.type + '">' + initials(n.name) + img + '</span>';
}


/* ==========================================================
   GRAPH: build the three rings around a seed artist
   Each entry: { id, ring, via: [node ids], why: "sentence", tag: "short line" (optional) }
   A node appears once, in the closest ring it qualifies for.
   ========================================================== */

function buildRings(seedId) {
  var g = NW.graph;
  var seed = NW.byId[seedId];
  var used = {}; used[seedId] = true;
  var rings = { 1: [], 2: [], 3: [] };

  function add(ring, id, via, why, tag) {
    if (used[id] || !NW.byId[id]) return;
    used[id] = true;
    rings[ring].push({ id: id, ring: ring, via: via, why: why, tag: tag });
  }
  function edges(test) { return $.grep(g.edges, test); }
  function name(id) { return NW.byId[id].name; }
  function sharedMembers(a, b) {    // people who were members of both artists
    var inA = $.map(edges(function (e) { return e.type === "member_of" && e.to === a; }), function (e) { return e.from; });
    return $.map(edges(function (e) { return e.type === "member_of" && e.to === b && inA.indexOf(e.from) > -1; }), function (e) { return e.from; });
  }

  var PEOPLE = ["member_of", "contributed_to"];
  var seedAlbums = $.map($.grep(g.nodes, function (n) { return n.type === "album" && n.artist === seedId; }), function (n) { return n.id; });

  // RING 1: members & side projects
  $.each(edges(function (e) { return e.type === "became" && (e.from === seedId || e.to === seedId); }), function (_, e) {
    var other = e.from === seedId ? e.to : e.from;
    add(1, other, sharedMembers(seedId, other), e.why || name(e.from) + " became " + name(e.to));
    rings[1][rings[1].length - 1].locked = true;     // its via + why are final, the member loop below leaves it alone
  });

  $.each(edges(function (e) { return PEOPLE.indexOf(e.type) > -1 && e.to === seedId; }), function (_, seedEdge) {
    var person = seedEdge.from;
    $.each(edges(function (e) { return PEOPLE.indexOf(e.type) > -1 && e.from === person && e.to !== seedId; }), function (_, e) {
      var existing = $.grep(rings[1], function (r) { return r.id === e.to; })[0];
      if (existing) {
        if (!existing.locked && existing.via.indexOf(person) < 0) {
          existing.via.push(person);                       // two members share it
          existing.why = peopleWhy(existing.via);
        }
        return;
      }
      add(1, e.to, [person], e.why || seedEdge.why || peopleWhy([person]));
    });
  });

  // RING 2: label & era (labels first, then their other artists, then shared crew)
  var hubs = [];
  function labelTag(label) {   // a "tag" on the seed's signed_to edge for this label (graph.js), if there is one
    var s = edges(function (e) { return e.type === "signed_to" && e.from === seedId && e.to === label; })[0];
    return s && s.tag;
  }
  $.each(edges(function (e) { return e.type === "released_on" && seedAlbums.indexOf(e.from) > -1; }), function (_, e) {
    hubs.push({ id: e.to, why: seed.name + " released records on " + name(e.to), tag: labelTag(e.to), mates: "Label mates on " + name(e.to) });
  });
  $.each(edges(function (e) { return e.type === "signed_to" && e.from === seedId; }), function (_, e) {
    hubs.push({ id: e.to, why: "Signed to " + name(e.to), tag: e.tag, mates: "Label mates on " + name(e.to) });
  });

  $.each(hubs, function (_, hub) { add(2, hub.id, [], hub.why, hub.tag); });

  $.each(hubs, function (_, hub) {
    $.each(g.edges, function (_, e) {
      if (e.to !== hub.id) return;
      var artist = e.type === "released_on" ? NW.byId[e.from].artist : e.from;
      if (NW.byId[artist] && NW.byId[artist].type === "artist") add(2, artist, [hub.id], hub.mates);
    });
  });

  $.each(edges(function (e) { return (e.type === "designed" || e.type === "produced") && seedAlbums.indexOf(e.to) > -1; }), function (_, crewEdge) {
    var verb = crewEdge.type === "designed" ? " designed covers for both" : " produced records for both";
    $.each(edges(function (e) { return e.from === crewEdge.from && e.type === crewEdge.type; }), function (_, e) {
      add(2, NW.byId[e.to].artist, [crewEdge.from], name(crewEdge.from) + verb);
    });
  });

  // RING 3: scenes & sounds (hand-picked kindred acts, then the clubs and places the artist was part of)
  $.each(edges(function (e) { return e.type === "adjacent" && (e.from === seedId || e.to === seedId); }), function (_, e) {
    add(3, e.from === seedId ? e.to : e.from, [], e.why, e.tag);
  });
  $.each(edges(function (e) { return (e.type === "co_owned" || e.type === "played_at") && e.from === seedId; }), function (_, e) {
    add(3, e.to, [], e.why || seed.name + " played " + name(e.to), e.tag);
  });

  // cap each ring at its max from graph.js
  $.each(rings, function (r) { rings[r] = rings[r].slice(0, g.rings[r].max); });
  return rings;
}


/* ---------- small helpers ---------- */

function findEntry(id) {
  var all = NW.rings[1].concat(NW.rings[2], NW.rings[3]);
  return $.grep(all, function (e) { return e.id === id; })[0];
}

function peopleWhy(via) { return viaNames(via) + " played in both"; }

// names read naturally: "A", "A & B", "A, B & C"
function viaNames(via) {
  var names = $.map(via, function (id) { return NW.byId[id].name; });
  return names.length > 2 ? names.slice(0, -1).join(", ") + " & " + names[names.length - 1] : names.join(" & ");
}


function initials(name) {
  var words = name.replace(/^the /i, "").split(/\s+/);
  return words.length > 1 ? words[0][0] + words[1][0] : words[0][0];
}

function meta(n) {
  var years = n.active ? n.active[0] + "–" + (n.active[1] || "now") : "";
  return $.grep([n.origin, years], Boolean).join(" · ");
}

function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }