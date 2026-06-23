document.getElementById("jobForm").addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();

  let email = document.getElementById("email").value.trim();

  let phone = document.getElementById("phone").value.trim();

  let message = document.getElementById("message").value.trim();

  let error = document.getElementById("error");

  error.innerHTML = "";

  if (name === "") {
    error.innerHTML = "Name is required";
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {
    error.innerHTML = "Enter a valid email address";
    return;
  }

  let phonePattern = /^[0-9]{10}$/;

  if (!phone.match(phonePattern)) {
    error.innerHTML = "Phone number must contain 10 digits";
    return;
  }

  if (message === "") {
    error.innerHTML = "Message cannot be empty";
    return;
  }

  alert("Application Submitted Successfully!");

  document.getElementById("jobForm").reset();
});
