/* ==========================================================
   New Worlds / Home
   Builds the three rows from data/home.js.
   avatar(), cover() and trackRow() live in js/shell.js.
   ========================================================== */

$(function () {
  var data = window.NW_HOME;   // from data/home.js

  // header
  $(".user-name").text(data.user.name);
  $(".home-lead").text(data.lead);

  // rows
  $("#stations").html($.map(data.stations, stationCard).join(""));
  $("#mixtapes").html($.map(data.mixtapes, mixtapeCard).join(""));
  $("#albums").html($.map(data.albums, albumTile).join(""));

  // ARTISTS YOU'VE been spinning: the first few from Library (needs data/library.js on the page)
  if (window.NW_LIBRARY && $("#home-artists").length) {
    $("#home-artists").html($.map(NW_LIBRARY.artists.slice(0, 5), function (a) {
      return listRow({ type: "artist", title: a.name, sub: a.last, photo: a.photo, color: a.color });
    }).join(""));
  }

  // page dots, one per card
  $(".row-dots").each(function () {
    var row = $("#" + $(this).data("for"));
    $(this).html(new Array(row.children().length + 1).join("<span></span>"));
    trackRow(row, $(this));
  });

  // play buttons on cards: load the first artist or album into the player and mark the card
  $(".view").on("click", "[data-play]", function (e) {
    e.stopPropagation();
    var card = $(this).closest(".card");
    var item = findItem(data, $(this).data("play"));
    if (!item) return;

    $(".card").removeClass("is-playing");
    card.addClass("is-playing");
    Player.load(item);
    Player.play();
  });
});


/* ---------- cards ---------- */

function stationCard(s) {
  return '<article class="card station" data-id="' + s.id + '" style="--station-color:' + s.color + '">' +
           '<div class="station-art">' + $.map(s.faces, function (f) { return avatar({ name: f.name, photo: f.photo, type: "artist" }); }).join("") + '</div>' +
           playButton(s.id, s.name) +
           '<div class="station-body">' +
             '<h3 class="station-title"><svg class="icon"><use href="#i-broadcast"/></svg>' + s.name + '</h3>' +
             '<p class="station-artists">' + s.artists.join(", ") + '</p>' +
           '</div>' +
         '</article>';
}

function mixtapeCard(m) {
  return '<article class="card mixtape" data-id="' + m.id + '">' +
           '<div class="mixtape-art">' + $.map(m.covers, cover).join("") + '</div>' +
           '<h3 class="mixtape-title">' + m.name + '</h3>' +
           '<p class="meta"><span>' + m.songs + ' songs</span><span>' + m.length + '</span></p>' +
         '</article>';
}

function albumTile(a) {
  return '<article class="card album-tile" data-id="' + a.id + '">' +
           cover(a) +
           '<p class="album-tile-title">' + a.name + '</p>' +
           '<p class="album-tile-artist">' + a.artist + '</p>' +
         '</article>';
}


/* ---------- small pieces ---------- */

function playButton(id, name) {
  return '<button class="round-btn" style="--btn: 33px" data-play="' + id + '" aria-label="Play ' + name + '">' +
           '<svg class="icon icon-fill"><use href="#i-play"/></svg>' +
         '</button>';
}

// what a play button loads into the mini player
function findItem(data, id) {
  if (id === "albums") {
    var a = data.albums[0];
    return { title: a.name, artist: a.artist, art: a.art, color: a.color };
  }
  var s = $.grep(data.stations, function (x) { return x.id === id; })[0];
  if (s) return { title: s.name, artist: s.faces[1].name, art: s.faces[1].photo, color: s.color };
}
