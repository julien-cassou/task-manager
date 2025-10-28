function Spotify() {
    const charger = document.querySelector(".lien button")
    charger.addEventListener("click", ()=> {
        const ifram = document.querySelector(".spotify iframe")
        ifram.src = document.getElementById("playlistInput").value
        console.log(ifram)
        ifram.classList.remove("display")
        document.querySelector(".LIEN").classList.add("display")
    })
}