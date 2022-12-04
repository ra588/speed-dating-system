
function main() {
    document.getElementById("loginButton")?.addEventListener('click', doLogin, false);
}
window.addEventListener("load", main, false);

function doLogin() {
    let usrname = document.getElementById('username');
    let passwd = document.getElementById('password');
    let info = document.getElementById('info');

    info.innerHTML = "Button works!";

    if(usrname.value === 'test' && passwd.value === 'test')
    {
        info.innerHTML = "Login Success!";
    }
    else
    {
        info.innerHTML = "Login FAILED!";
    }
}