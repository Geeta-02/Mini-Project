function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user === "" || pass === "") {
        alert("All fields are required");
    } else {
        alert("Login Successful");
        window.location.href = "home.html";
    }
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 300);
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

    li.onclick = function () {
        li.classList.toggle("completed");
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function changeBg() {
    document.body.style.background =
        "linear-gradient(135deg, #ffecd2, #fcb69f)";
}
