function mainPageElems() {
    let allElem = document.querySelectorAll('.elem')
    let elemPages = document.querySelectorAll('.elemPages')
    let backBtn = document.querySelectorAll('.elemPages .backBtn')

    allElem.forEach(function (elem) {
        elem.addEventListener('click', function () {
            elemPages[elem.id].style.display = 'block'
        })
    });

    backBtn.forEach(function (back) {
        back.addEventListener('click', function () {
            elemPages[back.id].style.display = 'none'
        })

    });
}
mainPageElems()

function todoList() {
    // localStorage.clear()
    let currentTask = []
    if (localStorage.getItem('current item')) {
        currentTask = JSON.parse(localStorage.getItem('current item'))
    } else console.log('empty');
    function renderTask() {
        localStorage.setItem('current item', JSON.stringify(currentTask))
        let allTask = document.querySelector('.alltask')
        let sum = ''
        // console.log(currentTask)
        currentTask.forEach(function (elem, idx) {
            if (elem.task.length > 3) {
                sum = sum + ` <div class="task">
                        <h3>${elem.task} <span class=${elem.imp}>imp</span></h3>
                        <div class="taskBtn">
                            <button id=${idx} class="DelBtn">Delete</button>
                        </div>
                        </div>`
            }
        })
        allTask.innerHTML = sum
        let DelBtn = document.querySelectorAll('.task .DelBtn')
        DelBtn.forEach(function (delButton) {
            delButton.addEventListener('click', function () {
                currentTask.splice(delButton.id, 1)

                renderTask()
            })
        })
    }
    renderTask()
    let addTaskBtn = document.querySelector('.todoListPage .todoContainer form')
    let taskInput = document.querySelector('.todoListPage .todoContainer form input')
    let taskDetailInput = document.querySelector('.todoListPage .todoContainer form textarea')
    let checkbox = document.querySelector('.addTodo form .checkBox #check')
    addTaskBtn.addEventListener('submit', function (e) {
        e.preventDefault()
        currentTask.push({
            task: taskInput.value,
            detail: taskDetailInput.value,
            imp: checkbox.checked

        })
        taskInput.value = ''
        taskDetailInput.value = ''
        checkbox.checked = false
        renderTask()
    })
}
todoList()


function dailyPlanner() {
    let dayPlanner = document.querySelector('.plannerContainer')

    let dayPlanreponse = JSON.parse(localStorage.getItem('dayPlanreponse')) || {}

    let hoursPlan = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)

    let WholeDaysum = ''
    hoursPlan.forEach(function (elem, idx) {

        let savereponse = dayPlanreponse[idx] || '';

        WholeDaysum = WholeDaysum + `<div class="plans">
                        <p class="time">${elem}</p>
                         <input id=${idx} type="text" placeholder="..." value=${savereponse}>
                    </div>`
    })
    dayPlanner.innerHTML = WholeDaysum
    let PlannerClearBtn = document.querySelector('.PlannerClearbtn button')
    PlannerClearBtn.addEventListener('click', function () {
        localStorage.clear()
        console.log('helo');
        location.reload()

    })
    let input = document.querySelectorAll('.plannerContainer input')
    input.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayPlanreponse[elem.id] = elem.value
            localStorage.setItem('dayPlanreponse', JSON.stringify(dayPlanreponse))


        })
    })



}
dailyPlanner()

function PomodoroTimer() {
    let totalTime = 25 * 60
    console.log(totalTime);
    let Maintimer = document.querySelector('.Maintimer h1')
    const padNumber = "0"
    function updateTimer() {
        let min = Math.floor(totalTime / 60)
        let sec = totalTime % 60
        // console.log(min, sec);
        Maintimer.innerHTML = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`

    }
    let startTimerBtn = document.querySelector('.mainTimerBtn .starTimer')
    let timerPauseBtn = document.querySelector('.mainTimerBtn .startPause')
    let timerRestBtn = document.querySelector('.mainTimerBtn .startRest')
    let timerInterval = null
    let IsWorkSession = true

    function startTimer() {
        let sessionOrRest = document.querySelector('.PomodoroTimer .session h3')
        startTimerBtn.addEventListener('click', function () {
            if (IsWorkSession) {
                totalTime = 25 * 60
                timerInterval = setInterval(function () {
                    if (totalTime > 0) {
                        totalTime--
                        updateTimer()
                    } else {
                        IsWorkSession = false
                        clearInterval(timerInterval)
                        Maintimer.innerHTML = "05:00"
                        sessionOrRest.textContent = "Rest"
                    }
                }, 10)
            } else {
                totalTime = 5 * 60
                timerInterval = setInterval(function () {
                    if (totalTime > 0) {
                        totalTime--
                        updateTimer()
                    } else {
                        IsWorkSession = true
                        clearInterval(timerInterval)
                        Maintimer.innerHTML = "25:00"
                        sessionOrRest.textContent = "Work Session"
                    }
                }, 10)
            }
        })
    }
    startTimer()
    function pauseTimer() {
        timerPauseBtn.addEventListener('click', function () {
            clearInterval(timerInterval)
            updateTimer()
            console.log('jeolo');

        })
    }
    pauseTimer()
    function restTimer() {
        timerRestBtn.addEventListener('click', function () {
            totalTime = 25 * 60
            clearInterval(timerInterval)
            updateTimer()

        })
    }
    restTimer()

}
PomodoroTimer()