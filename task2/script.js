// === Form Validation ===
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if (name === "" || email === "" || message === "") {
    msg.style.color = "red";
    msg.textContent = "⚠️ Please fill all fields!";
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    msg.style.color = "red";
    msg.textContent = "⚠️ Enter a valid email address!";
    return;
  }

  msg.style.color = "green";
  msg.textContent = "✅ Form submitted successfully!";
  document.getElementById("contactForm").reset();
});

// === To-Do List (DOM Manipulation) ===
function addTask() {
  let input = document.getElementById("taskInput");
  let taskValue = input.value.trim();

  if (taskValue === "") {
    alert("⚠️ Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = taskValue;

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
