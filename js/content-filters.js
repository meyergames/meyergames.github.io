
// POSTS

function initPosts() {
  handleUrlParams();
  var chboxes = document.getElementsByName( "ContentFilter" );
  for( var i=0; i<chboxes.length; i++ ) {
    togglePosts( chboxes[i] )
  }
}

function togglePosts(chbox) {
  var vis = "none";
  if( chbox.checked ) {
    vis = "block";
  }

  var posts = document.getElementsByTagName( "post" )
  for( var i=0; i<posts.length; i++ ) {
    if( posts[i].className == chbox.className ) {
      posts[i].style.display = vis
    }
  }
}

function handleUrlParams() {
  const keys = Array.of("topic", "collab", "category", "status", "work", "expertise");

  var boxesToEnable = new Array();
  for (i = 0; i < keys.length; i++) {
    const filter = new URLSearchParams(window.location.search).get(keys[i]);
    if (filter) {
      const split = filter.split(',');
      for (j = 0; j < split.length; j++) {
        const inputEl = document.getElementById(keys[i] + "-" + split[j]);
        if (inputEl && inputEl.tagName == "INPUT") {
          boxesToEnable.push(inputEl);
        }
      }
    }
  }

  if (boxesToEnable.length > 0) {
    var chboxes = document.getElementsByClassName("contentFilterChbox");
    for (i = 0; i < chboxes.length; i++) {
      chboxes[i].checked = false;
    }
    for (i = 0; i < boxesToEnable.length; i++) {
      boxesToEnable[i].checked = true;
    }
  }
}

// TILES

function initTiles() {
  var chboxes = document.getElementsByName( "contentFilterA" );
  for( var i=0; i<chboxes.length; i++ ) {
    toggleTiles( chboxes[i] )
  }
}

function toggleTiles( chbox ) {
  var vis = "none";
  if( chbox.checked ) {
    vis = "block";
  }

  var posts = document.getElementsByTagName( "tilecontainer" )
  for( var i=0; i<posts.length; i++ ) {
    // console.debug( posts[i].id + " = " + chbox.id + "?" )
    if( posts[i].id.includes( chbox.id ) ) {
      posts[i].style.display = vis

    }
  }
}

function toggleTilesSecondary( chbox ) {
  var vis = "none";
  if( chbox.checked ) {
    vis = "block";
  }

  var posts = document.getElementsByTagName( "tilecontainer" )
  for( var i=0; i<posts.length; i++ ) {
    if( posts[i].className.includes( chbox.className ) ) {
      posts[i].style.display = vis
    }
  }
}
