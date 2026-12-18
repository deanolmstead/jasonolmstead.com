/* ==========================================================
   New Worlds / Artist
   Fills the page for artist.html?artist=<id> from data/artists.js,
   or builds a simple version from data/graph.js if the artist isn't there yet.
   Sets the hooks listed at the top of artist.html; CSS does the rest.
   avatar(), cover() and Player live in js/shell.js.
   ========================================================== */

$(function () {
  var id = new URLSearchParams(location.search).get("artist") || "new-order";
  var artist = artistData(id);
  var page = $("#artist");

  // colors for the whole page
  document.documentElement.style.setProperty("--artist-accent", artist.accent);
  document.documentElement.style.setProperty("--artist-tint", artist.tint);
  document.title = artist.name + " · Music Discovery";

  // photo, name, bio
  if (artist.hero) $("#artist-hero").attr("src", artist.hero).on("error", function () { $(this).remove(); });
  $("#artist-name").text(artist.name);
  $("#artist-bio").text(artist.bio);
  $("#artist-more-text").text(artist.more ? " " + artist.more : "");
  if (!artist.more) $("#artist-more").remove();

  // Discovery pill opens Discovery with this artist in the center (when they're in the graph)
  if (window.NW_GRAPH && $.grep(NW_GRAPH.nodes, function (n) { return n.id === id; }).length) {
    $("#artist-discovery").attr("href", "discovery.html?artist=" + id);
  }

  // follow: remembered for this browser tab, so it sticks while you click around
  page.attr("data-following", String(followed(id, artist.following)));
  $("#artist-follow").on("click", function () {
    var on = page.attr("data-following") !== "true";
    page.attr("data-following", String(on));
    try { sessionStorage.setItem("nw-follow-" + id, on); } catch (e) {}
  });

  // bio: More / Less
  $("#artist-more").on("click", function () {
    page.attr("data-bio", page.attr("data-bio") === "open" ? "short" : "open");
  });

  // albums + sort
  renderAlbums();
  $("#artist-sort").on("click", function () {
    page.attr("data-sort", page.attr("data-sort") === "az" ? "recent" : "az");
    renderAlbums();
  });

  // play: the big button plays the first album, shuffle picks one at random, a cover plays itself
  $("#artist-play").on("click", function () { playAlbum(0); });
  $("#artist-shuffle").on("click", function () {
    $(this).toggleClass("is-on");
    playAlbum(Math.floor(Math.random() * artist.albums.length));
  });
  $("#artist-albums").on("click", ".card", function () {
    playAlbum($(this).data("i"));
  });

  // back: to the last screen you were on (Discovery, Library...), or Library if opened directly
  $("#artist-back").on("click", function () { goBack("library.html"); });


  function renderAlbums() {
    var list = $.map(artist.albums, function (a, i) { return $.extend({ i: i }, a); });
    if (page.attr("data-sort") === "az") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    $("#artist-albums").html($.map(list, function (a) {
      // no art yet: a muted sleeve with the name and year printed on it
      var sleeve = $.extend({}, a, { color: a.color || sleeveColor(a.name), label: a.name + (a.year ? " \u00b7 " + a.year : "") });
      return '<button class="card" data-i="' + a.i + '">' +
               cover(sleeve) +
               '<p class="album-grid-title">' + a.name + '</p>' +
             '</button>';
    }).join(""));
  }

  function playAlbum(i) {
    var a = artist.albums[i];
    if (!a) return;
    $("#artist-albums .card").removeClass("is-playing").filter('[data-i="' + i + '"]').addClass("is-playing");
    Player.load({ title: a.name, artist: artist.name, art: a.art, color: a.color });
    Player.play();
  }
});


/* ---------- data ---------- */

// the artist's page data: data/graph.js gives the basics (name, photo, origin),
// and anything in data/artists.js for this artist fills in or replaces them
function artistData(id) {
  var page = $.extend({}, graphArtist(id), (window.NW_ARTISTS && NW_ARTISTS[id]) || {});
  if (!page.albums.length && !page.more) page.bio = page.bio || "More on " + page.name + " coming soon.";
  return page;
}

function graphArtist(id) {
  var nodes = (window.NW_GRAPH && NW_GRAPH.nodes) || [];
  var named = new URLSearchParams(location.search).get("name");    // links can pass the name along
  var node = $.grep(nodes, function (n) { return n.id === id; })[0] || { name: named || "Unknown artist" };
  var albums = $.grep(nodes, function (n) { return n.type === "album" && n.artist === id; });
  var years = node.active ? node.active[0] + " to " + (node.active[1] || "now") : "";

  return {
    name: node.name,
    hero: node.photo,
    accent: "#4f7cff",
    tint: "#3a3f4a",
    following: false,
    bio: $.grep([node.origin, years], Boolean).join(", "),
    albums: $.map(albums, function (a) { return { name: a.name, year: a.year, art: a.art, color: (a.palette && a.palette.primary) || "" }; })
  };
}

// a steady muted color per album name, so placeholder sleeves aren't all the same grey
function sleeveColor(name) {
  var h = 0;
  for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return "hsl(" + h + ", 22%, 34%)";
}

function followed(id, fallback) {
  try {
    var saved = sessionStorage.getItem("nw-follow-" + id);
    if (saved !== null) return saved === "true";
  } catch (e) {}
  return !!fallback;
}
