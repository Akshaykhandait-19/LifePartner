const startBtn =
document.getElementById("startBtn");

if(startBtn){

startBtn.addEventListener("click",
async () => {

    const response =
    await fetch("http://localhost:8080");

    const data =
    await response.text();

    alert(data);

});
}

const registerBtn =
document.getElementById("registerBtn");

if(registerBtn){

registerBtn.addEventListener("click",
async () => {

    const userData = {

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        password:
        document.getElementById("password").value
    };

    const response = await fetch(
    "http://localhost:8080/register",

    {
        method: "POST",

        headers: {
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify(userData)
    });

    alert("User Registered!");

});
}

const loginBtn =
document.getElementById("loginBtn");

if(loginBtn){

loginBtn.addEventListener("click",
async () => {

    const loginData = {

        email:
        document.getElementById(
        "loginEmail").value,

        password:
        document.getElementById(
        "loginPassword").value
    };

    const response = await fetch(
    "http://localhost:8080/login",

    {
        method: "POST",

        headers: {
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify(loginData)
    });

    const data =
await response.text();

if(data === "Login Successful"){

    localStorage.setItem(
    "userEmail",
    loginData.email
    );

    window.location.href =
    "dashboard.html";

}
else{

    alert(data);

}

});
}