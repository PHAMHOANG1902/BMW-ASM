var music = document.getElementById("song");

function playMusic(){

music.play();

}

function pauseMusic(){

music.pause();

}

function changeSong(){

var selector = document.getElementById("songSelect");

music.src = selector.value;

music.play();

}