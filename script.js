let count = 0;

function addTask(){

let taskInput =
document.getElementById("taskInput");

let task =
taskInput.value.trim();

if(task===""){

alert("Please enter a task");

return;
}

let li =
document.createElement("li");

li.innerHTML =
task +
' <button onclick="deleteTask(this)">🗑 Delete</button>';

document
.getElementById("taskList")
.appendChild(li);

count++;

document
.getElementById("taskCount")
.innerText = count;

taskInput.value="";
}

function deleteTask(button){

button.parentElement.remove();

count--;

document
.getElementById("taskCount")
.innerText = count;
}

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name =
document.getElementById("name");

let email =
document.getElementById("email");

let message =
document.getElementById("message");

let error =
document.getElementById("error");

if(
name.value==="" ||
email.value==="" ||
message.value===""){

error.style.color = "#ef4444";

error.innerText =
"❌ Please fill all fields";

return;
}

let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email.value)){

error.style.color = "#ef4444";

error.innerText =
"❌ Invalid Email Address";

return;
}

error.style.color = "#22c55e";

error.innerText =
"✅ Thank you! Your message has been submitted successfully.";

name.value="";
email.value="";
message.value="";
});