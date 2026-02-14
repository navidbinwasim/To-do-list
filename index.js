const input = document.querySelector("#taskInput");
const tasklist = document.querySelector("#tasklist");
const addbtn = document.querySelector("#btn");

addbtn.addEventListener("click", (e)=>{
    const task = input.value.trim();

    if(task === "") return;
    const li = document.createElement("li");

    li.innerHTML = `
     <span class ="text">${task}</span>
     <button class="delete">x</button>

    `;

    tasklist.append(li);
    input.value ="";

});

tasklist.addEventListener("click",(e)=>{
    if(e.target.classList.contains("delete")){
        e.target.parentElement.remove();
    }

    if(e.target.classList.contains("text")){
        e.target.parentElement.classList.toggle("done");
    }
    
});