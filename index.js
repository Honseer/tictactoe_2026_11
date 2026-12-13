const mezo = document.querySelectorAll("#jatekter .koc")
const ujgomb = document.getElementById("ujjatek")

let jatekosok = 0
let xoLista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"]

for(let i = 0; i < mezo.length; i++) {
    mezo[i].addEventListener("click", function(){
        if (xoLista[i] == "_") {
            if (jatekosok % 2 == 0) {
                mezo[i].textContent = "X"
                xoLista[i] = "X"
            } else {
                mezo[i].textContent = "O"
                xoLista[i] = "O"
            }
            jatekosok += 1
        }
    console.log(xoLista);
    })
}

ujgomb.addEventListener("click", function(){
    for(let i = 0; i < mezo.length; i++){
        mezo[i].textContent = ""
        jatekosok = 0
        xoLista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"]
    }
})