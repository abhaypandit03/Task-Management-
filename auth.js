function signup() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    
    if(!name || !email || !password){
        alert("All fields are required");
        return;
    }

   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address");
        return;
    }

    
    if(password.length < 6){
        alert("Password must be at least 6 characters");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if(users.find(u => u.email === email)){
        alert("User already exists");
        return;
    }

    users.push({
        name,
        email,
        password,
        points: 0
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successful");
    window.location.href = "login.html";
}

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if(!email || !password){
        alert("Enter email and password");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if(!user){
        alert("Invalid Email or Password");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "index.html";
}

function logout(){
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}
function resetPassword(){
    const email = document.getElementById("email").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();

    if(!email || !newPassword){
        alert("All fields required");
        return;
    }

    if(newPassword.length < 6){
        alert("Password must be at least 6 characters");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userIndex = users.findIndex(u => u.email === email);

    if(userIndex === -1){
        alert("Email not registered");
        return;
    }

    users[userIndex].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Password Reset Successful");
    window.location.href = "login.html";
}