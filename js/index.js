const botonPlay = document.getElementById("boton-play");
const botonPausa = document.getElementById("boton-pausa");
const audio = document.getElementById('audio');

audio.pause()
botonPausa.style.display='none'
botonPlay.addEventListener("click", function(event){
    event.preventDefault();
    
    audio.play()
    botonPlay.style.display='none'
    botonPausa.style.display='block'

}
)

botonPausa.addEventListener("click", function(event){
    event.preventDefault();
    audio.pause()
    botonPlay.style.display='block'
    botonPausa.style.display='none'

}
)


botonPlay.addEventListener("mouseover", function(event){
    
    botonPlay.style.backgroundColor='red';
    botonPlay.style.color='white'


}
)


