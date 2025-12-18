function login() {
  const username = document.getElementById("username").value.trim();

  let role = "EMPLOYEE"; // default role

  if (username.toLowerCase() === "admin") {
    role = "ADMIN";
  } 
  else if (username.toLowerCase() === "super admin" || username.toLowerCase() === "superadmin") {
    role = "SUPERADMIN";
  } 
  else if (username.toLowerCase() === "employee") {
    role = "EMPLOYEE";
  }

  // Mock JWT token (simulating backend microservice)
  const fakeToken = {
    username: username,
    role: role
  };

  localStorage.setItem("token", JSON.stringify(fakeToken));

  window.location.href = "result.html";
}
