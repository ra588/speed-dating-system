
var logoutTime = 5000;

var logoutTimer;

let usrname = document.getElementById('username');
let passwd = document.getElementById('password');
let info = document.getElementById('info');


function main() {
    document.getElementById("loginButton").addEventListener('click', doLogin, false);
}
window.addEventListener("load", main, false);

function doLogin() {
    

    if(usrname.value === 'test' && passwd.value === 'test')
    {
        startLogoutTime();
        info.innerHTML = "Login Success!";
    }
    else
    {
        info.innerHTML = "Login FAILED!";
    }
}

function startLogoutTime() {
    logoutTimer = setTimeout(autoLogout, logoutTime);
}

function autoLogout() {

    info.innerHTML = "Auto logged out";
}