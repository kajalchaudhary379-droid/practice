function addTask() {

  let input = document.getElementById("taskInput");
  let list = document.getElementById("list");
  let msg = document.getElementById("msg");

  if (input.value === "") {
    msg.innerText = "Enter task!";
    return;
  }
}