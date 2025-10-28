let VariableHorloge = {
    settingsButton: document.querySelector(".settings-icon"),
    screen: document.querySelector(".screen p"),
    setting: document.getElementById("setting"),

    HeureSetting: document.querySelector(".Heure"),
    Minuteur: document.getElementById("Minuteur"),
    Pomodoro: document.getElementById("test"),
    window: document.getElementById("window"),

    // Minuteur
    pause: document.getElementById(("pause")),
    IntervallMinuteur: null,
    playMinuteur: document.getElementById("play2"),

    // Chrono
    divTour: document.getElementById("tour"),
    buttonsChrono: document.querySelector("#ButtonsTimer3"),
    intervalChrono: null,

    // Pomodoro
    buttonsPomodoro: document.querySelectorAll(".buttonPomodoro"),
    textePomodoro: document.getElementById("timePomodoro1"),
    texteShort: document.getElementById("timePomodoro2"),
    texteLong: document.getElementById("timePomodoro3"),
    // ======================================================= //
    nbPomodoro: 0,
    intervalPomodoro: null,
    fonctionPomodoro: Short,
    pomodoroTimerActu: 25,
    playPomodoro: document.getElementById("play4"),
    pausePomodoro: document.getElementById("pause4")
}



function CreateHorloge() {
    const timer = document.getElementById('timer');

    for (let i = 0; i < 12; i++) {
        const mark = document.createElement('div');
        mark.classList.add('minute-mark');
    
        // chaque repère toutes les 30° (360 / 12)
        const angle = i * 30;
        mark.style.transform = `rotate(${angle}deg) translateY(-90px)`;
        
        timer.appendChild(mark);
    }
}

function Pomodoro() {
    clearInterval(VariableHorloge.intervalPomodoro); // arrêt au cas où

    VariableHorloge.intervalPomodoro = setInterval(() => {
        let [hours, min, sec] = VariableHorloge.screen.textContent.split(":").map(Number);

        // Incrémentation
        if (sec === 59) {
            sec = 0;
            if (min === 59) {
                min = 0;
                hours += 1;
            } else {
                min += 1;
            }
        } else {
            sec += 1;
        }

        // Mise à jour de l'affichage
        VariableHorloge.screen.textContent =
            hours.toString().padStart(2, "0") + ":" +
            min.toString().padStart(2, "0") + ":" +
            sec.toString().padStart(2, "0");

        // Fin de la période Pomodoro ?
        const target = Number(VariableHorloge.pomodoroTimerActu);
        if(hours === 1) min += 60
        if (min >= target) {
            clearInterval(VariableHorloge.intervalPomodoro);
            VariableHorloge.fonctionPomodoro();
            Pomodoro();
        }
    }, 1000);
}

function Short() {
    VariableHorloge.screen.classList.remove("normal")
    VariableHorloge.screen.classList.add("red")
    VariableHorloge.screen.textContent = "00:00:00";
    VariableHorloge.nbPomodoro += 1;
    VariableHorloge.pomodoroTimerActu = Number(VariableHorloge.texteShort.value);
    VariableHorloge.fonctionPomodoro = normal;
}

function Long() {
    VariableHorloge.screen.classList.add("green")
    VariableHorloge.screen.classList.remove("red")
    VariableHorloge.screen.classList.remove("normal")
    VariableHorloge.screen.textContent = "00:00:00";
    VariableHorloge.pomodoroTimerActu = Number(VariableHorloge.texteLong.value);
    VariableHorloge.fonctionPomodoro = normal;
}

function normal() {
    VariableHorloge.screen.classList.remove("green")
    VariableHorloge.screen.classList.remove("red")
    VariableHorloge.screen.classList.add("normal")

    VariableHorloge.screen.textContent = "00:00:00";
    VariableHorloge.pomodoroTimerActu = Number(VariableHorloge.textePomodoro.value);
    if (VariableHorloge.nbPomodoro === 3) {
        VariableHorloge.nbPomodoro = 0;
        VariableHorloge.fonctionPomodoro = Long;
    } else {
        VariableHorloge.fonctionPomodoro = Short;
    }
}

function Chronomètre() {
    VariableHorloge.intervalChrono = setInterval(() => {
        let [hours, min, sec] = VariableHorloge.screen.textContent.split(":").map(Number)
        if(sec === 59) {
            sec = 0
            if(min === 59) {
                min = 0
                hours += 1
            }
            else {
                min += 1
            }
        }
        else {
            sec += 1
        }
        VariableHorloge.screen.textContent = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    }, 1000)
}

function Minuteur() {
    const pMinuteur = document.getElementById("timeInput")
    VariableHorloge.screen.textContent = pMinuteur.value
    pMinuteur.value = "00:05:00"
    if(VariableHorloge.IntervallMinuteur !== null) {
        return
    }
    VariableHorloge.IntervallMinuteur = setInterval(() => {
    let [hours, min, sec] = VariableHorloge.screen.textContent.split(":").map(Number);
        if (hours === 0 && min === 0 && sec === 0) {
            clearInterval(VariableHorloge.IntervallMinuteur);
            return;
        }
        if (sec > 0) {
            sec--;
        } else {
            sec = 59;
            if (min > 0) {
                min--;
            } else {
                min = 59;
                if (hours > 0) {
                    hours--;
                }
            }
        }
        VariableHorloge.screen.textContent = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    }, 1000)
}

function MinuteurPausePlay() {
    VariableHorloge.IntervallMinuteur = setInterval(() => {
    let [hours, min, sec] = VariableHorloge.screen.textContent.split(":").map(Number);
        if (hours === 0 && min === 0 && sec === 0) {
            clearInterval(VariableHorloge.IntervallMinuteur);
            return;
        }
        if (sec > 0) {
            sec--;
        } else {
            sec = 59;
            if (min > 0) {
                min--;
            } else {
                min = 59;
                if (hours > 0) {
                    hours--;
                }
            }
        }
        VariableHorloge.screen.textContent = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    }, 1000)
}


function Horloge() {
    VariableHorloge.settingsButton.addEventListener("click", ()=> {
        VariableHorloge.setting.classList.remove("display")
    })

    const croixSettings = document.querySelector("#navbar img")
    croixSettings.addEventListener("click", ()=> {
        VariableHorloge.setting.classList.add("display")
        VariableHorloge.HeureSetting.classList.add("display")
        VariableHorloge.Minuteur.classList.add("display")
        VariableHorloge.Pomodoro.classList.add("display")
        VariableHorloge.window.classList.remove("display")
    })

    // =====================  Chronomètre  ================== //


    const sectionChrono = document.getElementById("two")
    sectionChrono.addEventListener("click", ()=> {
        // Boutons Minuteur
        VariableHorloge.pause.classList.add("display")
        VariableHorloge.playMinuteur.classList.add("display")
        // Boutons Pomodoro
        clearInterval(VariableHorloge.intervalPomodoro)
        VariableHorloge.pausePomodoro.classList.add("display")
        VariableHorloge.playPomodoro.classList.add("display")
        VariableHorloge.screen.classList.remove("red")
        VariableHorloge.screen.classList.remove("green")
         VariableHorloge.screen.classList.add("normal")
        
        

        VariableHorloge.screen.textContent = "00:00:00"
        clearInterval(VariableHorloge.intervalChrono)
        playChrono.classList.add("display")
        pauseChrono.classList.remove("display")
        VariableHorloge.setting.classList.add("display")
        VariableHorloge.buttonsChrono.classList.remove("display")
        Chronomètre()
    })


    const playChrono = document.getElementById("play3")
    const pauseChrono = document.getElementById("pause3")
    pauseChrono.addEventListener("click", ()=> {
        pauseChrono.classList.add("display")
        playChrono.classList.remove("display")
        clearInterval(VariableHorloge.intervalChrono)
    })

    playChrono.addEventListener("click", ()=> {
        playChrono.classList.add("display")
        pauseChrono.classList.remove("display")
        Chronomètre()
    })

    // =====================  Minuteur  ===================== //
    const sectionMinuteur = document.getElementById("three")
    sectionMinuteur.addEventListener("click", ()=> {
        VariableHorloge.window.classList.add("display")
        VariableHorloge.Minuteur.classList.remove("display")
    })

    const ajoutTempsButtons = document.querySelectorAll(".ajoutTemps")
    const pMinuteur = document.getElementById("timeInput")
    ajoutTempsButtons[0].addEventListener("click", ()=> {
        let [hours, min, sec] = pMinuteur.value.split(":").map(Number)
        sec += 30
        if(sec >= 60) {
            min += 1
            sec = 0
            if (min >= 60) {
                hours +=1
                min = 0
            }
        }
        pMinuteur.value = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    })
    ajoutTempsButtons[1].addEventListener("click", ()=> {
        let [hours, min, sec] = pMinuteur.value.split(":").map(Number)
        min += 1
        if (min >= 60) {
            hours +=1
            min = 0
        }
        pMinuteur.value = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    })
    ajoutTempsButtons[2].addEventListener("click", ()=> {
        let [hours, min, sec] = pMinuteur.value.split(":").map(Number)
        min += 5
        if (min >= 60) {
                hours +=1
            min = 0
        }
        pMinuteur.value = hours.toString().padStart(2, "0") + ":" + min.toString().padStart(2, "0") + ":" + sec.toString().padStart(2, "0")
    })

    const PlayMinuteurButton = document.querySelector(".play")
    PlayMinuteurButton.addEventListener("click", ()=> {
        // Boutons Chrono
        VariableHorloge.buttonsChrono.classList.add("display")
        clearInterval(VariableHorloge.intervalChrono)
        // Boutons Pomodoro
        clearInterval(VariableHorloge.intervalPomodoro)
        VariableHorloge.pausePomodoro.classList.add("display")
        VariableHorloge.playPomodoro.classList.add("display")
        VariableHorloge.screen.classList.remove("red")
        VariableHorloge.screen.classList.remove("green")
        VariableHorloge.screen.classList.add("normal")

        VariableHorloge.Minuteur.classList.add("display")
        VariableHorloge.window.classList.remove("display")
        VariableHorloge.setting.classList.add("display")
        VariableHorloge.pause.classList.remove("display")
        VariableHorloge.playMinuteur.classList.add("display")
        Minuteur()
    })

    VariableHorloge.pause.addEventListener("click", ()=> {
        clearInterval(VariableHorloge.IntervallMinuteur)
        VariableHorloge.IntervallMinuteur = null
        VariableHorloge.pause.classList.add("display")
        VariableHorloge.playMinuteur.classList.remove("display")
    })

    VariableHorloge.playMinuteur.addEventListener("click", ()=>  {
        VariableHorloge.playMinuteur.classList.add("display")
        VariableHorloge.pause.classList.remove("display")
        MinuteurPausePlay()
    })

    // =====================  Pomodoro  ===================== //
    const sectionPomodoro = document.getElementById("four")
    sectionPomodoro.addEventListener("click", ()=> {
        VariableHorloge.window.classList.add("display")
        VariableHorloge.Pomodoro.classList.remove("display")
    })

    VariableHorloge.buttonsPomodoro[0].addEventListener("click", ()=> {
        VariableHorloge.textePomodoro.classList.remove("display")
        VariableHorloge.buttonsPomodoro[0].classList.add("clicked")
        
        VariableHorloge.texteLong.classList.add("display")
        VariableHorloge.buttonsPomodoro[2].classList.remove("clicked")
        VariableHorloge.texteShort.classList.add("display")
        VariableHorloge.buttonsPomodoro[1].classList.remove("clicked")
    })

    VariableHorloge.buttonsPomodoro[1].addEventListener("click", ()=> {
        VariableHorloge.textePomodoro.classList.add("display")
        VariableHorloge.buttonsPomodoro[0].classList.remove("clicked")
        VariableHorloge.texteLong.classList.add("display")
        VariableHorloge.buttonsPomodoro[2].classList.remove("clicked")

        VariableHorloge.texteShort.classList.remove("display")
        VariableHorloge.buttonsPomodoro[1].classList.add("clicked")
    })

    VariableHorloge.buttonsPomodoro[2].addEventListener("click", ()=> {
        VariableHorloge.textePomodoro.classList.add("display")
        VariableHorloge.buttonsPomodoro[0].classList.remove("clicked")

        VariableHorloge.texteLong.classList.remove("display")
        VariableHorloge.buttonsPomodoro[2].classList.add("clicked")

        VariableHorloge.texteShort.classList.add("display")
        VariableHorloge.buttonsPomodoro[1].classList.remove("clicked")
    })

    
    const StartPomodoro = document.querySelector(".startPomodoro")
    StartPomodoro.addEventListener("click", ()=> {
        // Boutons Minuteur
        VariableHorloge.pause.classList.add("display")
        VariableHorloge.playMinuteur.classList.add("display")
        
        // Boutons Chrono
        VariableHorloge.buttonsChrono.classList.add("display")
        clearInterval(VariableHorloge.intervalChrono)

        VariableHorloge.screen.textContent = "00:00:00";
        VariableHorloge.pausePomodoro.classList.remove("display")
        VariableHorloge.pomodoroTimerActu = document.getElementById("timePomodoro1").value
        VariableHorloge.Pomodoro.classList.add("display")
        VariableHorloge.window.classList.remove("display")
        VariableHorloge.setting.classList.add("display")
        Pomodoro()
    })

    VariableHorloge.pausePomodoro.addEventListener("click", ()=> {
        VariableHorloge.pausePomodoro.classList.add("display")
        VariableHorloge.playPomodoro.classList.remove("display")
        clearInterval(VariableHorloge.intervalPomodoro)
    })

    VariableHorloge.playPomodoro.addEventListener("click", ()=> {
        VariableHorloge.playPomodoro.classList.add("display")
        VariableHorloge.pausePomodoro.classList.remove("display")
        Pomodoro()
    })
}