/* ==========================================================
   New Worlds / Shell
   Mini player + bottom nav, shared by every page.
   Sets #player[data-state] and --progress; CSS does the rest.
   Other files load a song with: Player.load({ title, artist, art, color })
   Also holds the small helpers every view uses: avatar(), cover(), initials(), trackRow().
   ========================================================== */

var Player = {
  timer: null,
  progress: 0,          // 0 to 100

  // show a song in the player (doesn't start it)
  load: function (song) {
    Player.song = song;
    $(".player-title").text(song.title);
    $(".player-artist").text(song.artist);
    $(".player-art").css("--tint", song.color || "").html(song.art ? '<img src="' + song.art + '" alt="" onerror="this.remove()">' : "");
    Player.setProgress(song.progress || 0);
  },

  play: function () {
    $("#player").attr("data-state", "playing");
    Player.save();
    clearInterval(Player.timer);
    // fake playback: creep the bar along, about a 3.5 minute song
    Player.timer = setInterval(function () {
      Player.setProgress(Player.progress >= 100 ? 0 : Player.progress + 0.5);
    }, 1000);
  },

  pause: function () {
    $("#player").attr("data-state", "paused");
    clearInterval(Player.timer);
    Player.save();
  },

  toggle: function () {
    $("#player").attr("data-state") === "playing" ? Player.pause() : Player.play();
  },

  setProgress: function (pct) {
    Player.progress = pct;
    $("#player")[0].style.setProperty("--progress", pct + "%");
  },

  // remember the song between pages (this tab only), so the player carries over when you switch views
  save: function () {
    try {
      sessionStorage.setItem("nw-player", JSON.stringify({
        song: Player.song, progress: Player.progress, playing: $("#player").attr("data-state") === "playing"
      }));
    } catch (e) {}
  },
  restore: function () {
    try { return JSON.parse(sessionStorage.getItem("nw-player")); } catch (e) { return null; }
  }
};


$(function () {
  // show what's playing: whatever was on the last page, or nowPlaying from data/home.js
  var last = Player.restore();
  if (last && last.song) {
    Player.load($.extend({}, last.song, { progress: last.progress }));
    if (last.playing) Player.play();
  } else if (window.NW_HOME) {
    Player.load(window.NW_HOME.nowPlaying);
  }
  $(window).on("pagehide", Player.save);   // keep the progress bar where it was

  // profile photo in the page header, on any page that has one
  if ($("#profile").length && window.NW_HOME) {
    var u = window.NW_HOME.user;
    $("#profile").html(avatar({ name: u.name, photo: u.photo, type: "artist" }));
  }

  $(".player-toggle").on("click", Player.toggle);
  $(".player-next").on("click", function () { Player.setProgress(0); });   // no queue yet: restart the bar

  // nav: mark the current tab from #app[data-view]
  var view = $("#app").attr("data-view");
  $(".nav-tab").removeClass("is-on").filter('[data-tab="' + view + '"]').addClass("is-on");
});


/* ==========================================================
   SHARED HELPERS
   ========================================================== */

// circle (artists) or squircle (everything else) with initials under the photo
function avatar(n) {
  var img = n.photo ? '<img src="' + n.photo + '" alt="" onerror="this.remove()">' : '';
  var tint = n.color ? ' style="--tint:' + n.color + '"' : '';
  return '<span class="avatar" data-type="' + (n.type || "artist") + '"' + tint + '>' + initials(n.name) + img + '</span>';
}

// album art; its color shows until the image loads, or if the file is missing
function cover(c) {
  var img = c.art ? '<img src="' + c.art + '" alt="" onerror="this.remove()">' : '';
  return '<span class="cover" style="--tint:' + (c.color || "") + '">' + img + '</span>';
}

function initials(name) {
  var words = name.replace(/^the /i, "").split(/\s+/);
  return words.length > 1 ? words[0][0] + words[1][0] : words[0][0];
}


/* ---------- carousel dots ----------
   Works out which card is nearest the left edge as the row scrolls
   and puts .is-on on the matching dot. Tapping a dot scrolls to its card. */

function trackRow(row, dots) {
  function update() {
    var cards = row.children();
    var step = cards.eq(1).length ? cards.eq(1).position().left - cards.eq(0).position().left : 1;
    var i = Math.round(row.scrollLeft() / step);
    // at the far right the last card may never reach the left edge, so the last dot wins there
    if (row.scrollLeft() + row.innerWidth() >= row[0].scrollWidth - 2) i = cards.length - 1;
    dots.children().removeClass("is-on").eq(i).addClass("is-on");
  }

  row.on("scroll", update);
  dots.on("click", "span", function () {
    var card = row.children().eq($(this).index())[0];
    row[0].scrollTo({ left: card.offsetLeft - row.children()[0].offsetLeft, behavior: "smooth" });
  });
  update();
}
