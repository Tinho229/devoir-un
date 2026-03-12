const addTask = document.querySelector("form")
if(addTask) {
    addTask.addEventListener("submit" , (event) =>  {
        event.preventDefault();
        let elementbody = document.querySelector("tbody")
        let lineAdd = document.createElement("tr")
        

        lineAdd.innerHTML = `<td>${valueInput.value}</td><td>${valueInput.value}</td><td>${valueInput.value}</td><td>${valueInput.value}</td><td>${valueInput.value}</td>` 
        elementbody.appendChild(lineAdd)
    })
   
}

class Task {
    constructor(name , description , time) {
        this.name = name ;
        this.description = description
        this.time = time
    }
}


class taskManager {

    constructor () {
        if (localStorage.getItem(JSON.stringify("mon_tableau"))){
            this.listTask = JSON.parse(localStorage.getItem(JSON.stringify("mon_tableau")))
        }
        else {
            this.listTask = []
            (localStorage.setItem("mon_tableau" ,  this.listTask))
        }
    }

    addTask () {
        const addTask = document.querySelector("form")
        if(addTask) {
            addTask.addEventListener("submit" , (event) =>  {
                event.preventDefault();
                let elementbody = document.querySelector("tbody")
                let valueInput = document.querySelector("input") 
                const task = new Task(valueInput.value ,"POO1" , Date.now())
                let lineAdd = document.createElement("tr")
                lineAdd.innerHTML = `<td>${valueInput.value}</td><td>${"POO1"}</td><td>${Date.now()}</td><td><button>Terminé</button></td><td>${valueInput.value}</td>` 
                elementbody.appendChild(lineAdd)

            })
        }

    }
}

let me = new taskManager()

me.addTask()
