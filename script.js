let task = document.querySelector("#task");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");
let tasks = document.querySelectorAll(".task");
let modal = document.querySelector(".modal");
let addnewtask = document.querySelector("#add-new-task");
let taskarray = [task, progress, done];
let taskobj = {};
let dragelement = null;


function Addtask(title, discription, colomn) {
    let div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML = `<h2>${title}</h2>
                     <p>${discription}</p>
                      <button>Delete</button>
    `
    colomn.appendChild(div);
    div.addEventListener("drag", () => {
        dragelement = div;
    })
    let Delete = div.querySelector("button");
    Delete.addEventListener("click", () => {
        div.remove();
        Updatetaskcount()
    })

}

function Updatetaskcount() {
    taskarray.forEach((col) => {
        let tasks = col.querySelectorAll(".task");
        let count = col.querySelector(".right");
        taskobj[col.id] = Array.from(tasks).map((t) => {
            return {
                title: t.querySelector("h2").innerText,
                discription: t.querySelector("p").innerText
            }
        })
        localStorage.setItem("Tasks", JSON.stringify(taskobj))
        count.innerText = tasks.length;
    })
}

if (localStorage.getItem("Tasks")) {
    let data = JSON.parse(localStorage.getItem("Tasks"));
    // console.log(data)
    for (const col in data) {
        let colomn = document.querySelector(`#${col}`);
        data[col].forEach((task) => {
            Addtask(task.title, task.discription, colomn)
        })
    }
    Updatetaskcount();
}



tasks.forEach((task) => {
    task.addEventListener("drag", () => {
        dragelement = task;
    });

})
let right = document.querySelector(" nav .right");
right.addEventListener("click", () => {
    modal.classList.add("active")
})
let modalbg = document.querySelector(".modal-bg");
modalbg.addEventListener("click", () => {
    modal.classList.remove("active")
})


addnewtask.addEventListener("click", () => {
    let inputtext = document.querySelector("#input-text").value
    let textarea = document.querySelector("#txt-area").value
    Addtask(inputtext, textarea,task);
    Updatetaskcount();
    modal.classList.remove("active");
    document.querySelector("#input-text").value = "";
    document.querySelector("#txt-area").value = "";
})

function drag(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault()
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault()
        column.classList.remove("hover-over")
    })
    column.addEventListener("dragover", (e) => {
        e.preventDefault()
    })
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragelement);
        column.classList.remove("hover-over");
        Updatetaskcount();

    })

}

drag(task);
drag(progress);
drag(done);


