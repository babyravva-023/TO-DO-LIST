function addTask(){

let input=document.getElementById("taskInput");
let task=input.value;

if(task===""){
alert("Enter a task");
return;
}

let li=document.createElement("li");

let span=document.createElement("span");
span.textContent=task;

let completeBtn=document.createElement("button");
completeBtn.textContent="Complete";
completeBtn.className="complete-btn";

completeBtn.onclick=function(){
span.classList.toggle("completed");
}

let deleteBtn=document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.className="delete-btn";

deleteBtn.onclick=function(){
li.remove();
}

li.appendChild(span);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);

document.getElementById("taskList").appendChild(li);

input.value="";
}