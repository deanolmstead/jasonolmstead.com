/* ==========================================================
   New Worlds / Library
   Builds the on repeat row and the been spinning list.
   Chips set #library[data-filter], the sort button sets [data-sort],
   and the search field narrows whatever list is showing.
   avatar(), cover() and Player live in js/shell.js.
   ========================================================== */

$(function () {
  var lib = window.NW_LIBRARY;   // from data/library.js
  var home = window.NW_HOME;     // from data/home.js (mixtapes, stations, user)

  // on repeat
  $("#on-repeat").html($.map(lib.onRepeat, songTile).join(""));

  var shown = [];   // the rows currently in the list, in order (for taps); set by renderList()

  // first draw: light up the chip that matches #library[data-filter], then draw its list
  $('.chip[data-filter="' + $("#library").attr("data-filter") + '"]').addClass("is-on");
  renderList();

  // chips: pick what the list shows
  $(".chip").on("click", function () {
    $(".chip").removeClass("is-on");
    $(this).addClass("is-on");
    $("#library").attr("data-filter", $(this).data("filter"));
    renderList();
  });

  // sort: recent (as listed in the data) or A to Z
  $("#lib-sort").on("click", function () {
    var lib = $("#library");
    lib.attr("data-sort", lib.attr("data-sort") === "az" ? "recent" : "az");
    renderList();
  });

  // search narrows the current list as you type
  $("#lib-search").on("input", renderList);

  // play: a song tile plays that song, the section button plays the first one
  $("#on-repeat").on("click", ".song-tile", function () { playSong($(this).index()); });
  $("[data-play='repeat']").on("click", function () { playSong(0); });

  // tapping an album, mixtape or station row plays it (artist rows are links to their page)
  $("#lib-list").on("click", "div.list-row", function () {
    var it = shown[$(this).index()];
    if (!it) return;
    $("#lib-list .list-row").removeClass("is-playing");
    $(this).addClass("is-playing");
    Player.load({ title: it.title, artist: it.artist || it.sub, art: it.art || it.photo, color: it.color });
    Player.play();
  });
  $("#lib-list").on("click", ".list-more", function (e) { e.stopPropagation(); });   // the ... menu isn't built yet

  function playSong(i) {
    var s = lib.onRepeat[i];
    $(".song-tile").removeClass("is-playing").eq(i).addClass("is-playing");
    Player.load({ title: s.title, artist: s.artist, art: s.art, color: s.color });
    Player.play();
  }


  /* ---------- the list ----------
     Every type is turned into the same shape: { type, title, sub, art/photo }
     so one row template draws them all. To add a new kind of list, add a chip
     with its data-filter and one line here that maps its data to that shape. */

  function renderList() {
    var filter = $("#library").attr("data-filter");
    var sort = $("#library").attr("data-sort");
    var q = $.trim($("#lib-search").val()).toLowerCase();

    var items = {
      artists:  $.map(lib.artists, function (a) { return { type: "artist", title: a.name, sub: a.last, photo: a.photo, color: a.color }; }),
      albums:   $.map(lib.albums, function (a) { return { type: "album", title: a.name, sub: a.artist, artist: a.artist, art: a.art, color: a.color }; }),
      mixtapes: $.map(home.mixtapes, function (m) { return { type: "mixtape", title: m.name, sub: m.songs + " songs \u2022 " + m.length, artist: "Mixtape", art: m.covers[1].art, color: m.covers[1].color }; }),
      stations: $.map(home.stations, function (s) { return { type: "station", title: s.name, sub: s.artists.join(", "), artist: s.faces[1].name, photo: s.faces[1].photo, color: s.color }; })
    }[filter];

    if (q) items = $.grep(items, function (it) { return (it.title + " " + it.sub).toLowerCase().indexOf(q) > -1; });
    if (sort === "az") items = items.slice().sort(function (a, b) { return a.title.localeCompare(b.title); });

    shown = items;
    $("#lib-list").html(items.length ? $.map(items, listRow).join("") : '<p class="list-empty">Nothing here for "' + q + '" yet.</p>');
  }
});


/* ---------- templates ----------
   listRow() (the been spinning rows) lives in js/shell.js, since Home uses it too. */

function songTile(s) {
  return '<button class="card song-tile">' +
           cover(s) +
           '<p class="song-title">' + s.title + '</p>' +
           '<p class="song-artist">' + s.artist + '</p>' +
         '</button>';
}
