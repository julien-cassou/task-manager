/**================================================
            programmes
================================================**/

let VariablesTodo = {
    editButton: document.getElementById("edit"),
    addButton: document.getElementById("add"),
    validButton: document.getElementById("valid"),
    finishButton: document.querySelector(".termine"),
    clearButton: document.getElementById("clear"),
    enHaut:1,
    LigneLibre: 1,
    ligneUsed: [false, false, false, false, false, false, false, false, false, false, false]
}

function chercheLigneLibre(ligneUsed) {
    for(let i = 0; i < ligneUsed.length; i++) {
        if(!ligneUsed[i]) return i+1
    }
    return -1
}

function GestionRemoveButton(ListeButtonRemove) {
    for(let i = 0; i < ListeButtonRemove.length; i++) {
            ListeButtonRemove[i].classList.remove("display")
    }
}

function GestionPlusButton(VariablesTodo) {
    VariablesTodo.LigneLibre = chercheLigneLibre(VariablesTodo.ligneUsed)

    if(VariablesTodo.LigneLibre !== -1) {
        let ligneActu = document.querySelector(`.L${VariablesTodo.LigneLibre} input[type="text"]`)
        let divActu = document.querySelector(`.L${VariablesTodo.LigneLibre}`)
        
        divActu.classList.remove("display")
        ligneActu.focus()
        VariablesTodo.ligneUsed[VariablesTodo.LigneLibre - 1] = true
        if(VariablesTodo.LigneLibre < VariablesTodo.enHaut) MAJenHautId(VariablesTodo)
    }
    else {
        throw new Error("plus de place")
    }
}

function MAJenHautId(VariablesTodo) {
    for(let i = 0; i < VariablesTodo.ligneUsed.length; i++) {
        if(VariablesTodo.ligneUsed[i]) {
            if (i + 1 === VariablesTodo.enHaut) {
                return
            }
            let ligneEnHaut = document.querySelector(`.L${i+1}`)
            ligneEnHaut.id = "enHaut"
            
            let OldLigneHaut = document.querySelector(`.L${VariablesTodo.enHaut}`)
            OldLigneHaut.removeAttribute("id")
            VariablesTodo.enHaut = i + 1
            return
        }
    }
}

function AjoutEventDelete(ListeButtonRemove, VariablesTodo) {
    for(let i = 0; i < ListeButtonRemove.length; i++) {
        // console.log(`${i} ${ListeButtonRemove[i]}`)
        ListeButtonRemove[i].addEventListener("click", () => {
            let divParent = ListeButtonRemove[i].closest(".ligne")
            divParent.classList.add("display")

            let textDivParent = divParent.querySelector('input[type="text"]')
            if(textDivParent) textDivParent.textContent = ""

            VariablesTodo.LigneLibre = chercheLigneLibre(VariablesTodo.ligneUsed)
            VariablesTodo.ligneUsed[i] = false
            MAJenHautId(VariablesTodo)
        })
    }
}

function AffichageQdTerminé() {
    let DivTerminé = document.getElementById("Award")
    DivTerminé.classList.remove("display")
}

function AffichageInfo() {
    let InfoButton = document.getElementById("infoParent")
    InfoButton.classList.remove("display")

    setTimeout(() => {
        InfoButton.classList.add("display")
    }, 1500)
}

function TodoList () {
    // Gestion bouton de modification
    VariablesTodo.editButton.addEventListener("click", () => {
        VariablesTodo.editButton.classList.add("display")
        let ListeButtonRemove = document.querySelectorAll(".ligne:not(.display) img")
        GestionRemoveButton(ListeButtonRemove)
        VariablesTodo.addButton.classList.remove("display")
        VariablesTodo.validButton.classList.remove("display")
        VariablesTodo.clearButton.classList.remove("display")

        AjoutEventDelete(ListeButtonRemove, VariablesTodo)
    })

    // Gestion bouton "+"
    VariablesTodo.addButton.addEventListener("click", () => {
        try {
            GestionPlusButton(VariablesTodo)
        } catch {
            AffichageInfo()
        }

        // Affichage des nouveaux boutons remove
        ListeButtonRemove = document.querySelectorAll(".ligne:not(.display) img")
        GestionRemoveButton(ListeButtonRemove)

        AjoutEventDelete(ListeButtonRemove, VariablesTodo)
    })

    VariablesTodo.validButton.addEventListener("click", () => {
        VariablesTodo.editButton.classList.remove("display")
        VariablesTodo.validButton.classList.add("display")
        VariablesTodo.addButton.classList.add("display")
        VariablesTodo.clearButton.classList.add("display")

        let ListeButtonRemove = document.querySelectorAll(".ligne:not(.display) img")
        for(let i = 0; i < ListeButtonRemove.length; i++) {
            ListeButtonRemove[i].classList.add("display")
        }
    })

    VariablesTodo.finishButton.addEventListener("click", () => {
        const ListCheckedButton = document.querySelectorAll(".ligne:not(.display) input[type='checkbox']")
        let booléen = true
        for(let i = 0; i < ListCheckedButton.length; i++) {
            if(!ListCheckedButton[i].checked) booléen = false
        }
        if(booléen) {
            AffichageQdTerminé()
        }
    })

    let DivTerminé = document.getElementById("Award")
    DivTerminé.addEventListener("click", () => {
        DivTerminé.classList.add("display")  
    })

    VariablesTodo.clearButton.addEventListener("click", () => {
        ListeDivLigne = document.querySelectorAll(".ligne:not(.display)")
        for(let i = 0; i < ListeDivLigne.length; i++) {
            let checkbox = ListeDivLigne[i].querySelector(".tasks")
            let text = document.getElementById(`inputTache${i+1}`)

            text.value=""
            checkbox.checked = false
            ListeDivLigne[i].classList.add("display")
        }
        VariablesTodo.ligneUsed = [false, false, false, false, false, false, false, false, false, false, false]
        MAJenHautId(VariablesTodo)
    })
}