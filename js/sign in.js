var email = document.getElementById("EmailInput")
var password = document.getElementById("passwordInput")
var successMsg = document.getElementById("successMsg")
var errorMsg = document.getElementById("errorMsg")
var failMsg = document.getElementById('failMsg')


var loginInfo = [];

if (localStorage.getItem('loginInfo') != null) {
    loginInfo = JSON.parse(localStorage.getItem('loginInfo'));
}

function info() {
  
    if (email.value === '' || password.value === '') {
        failMsg.classList.remove('d-none');
        successMsg.classList.add('d-none');
        errorMsg.classList.add('d-none');
        return false;
    }

    for (var i = 0; i < loginInfo.length; i++) {
        if (loginInfo[i].email == email.value) {
            if (loginInfo[i].password == password.value) {
                setTimeout(function () {
                    window.location.href = "home.html";
                }, 1000);
                errorMsg.classList.add('d-none')
                successMsg.classList.remove('d-none')
                failMsg.classList.add('d-none')
                clearInfo();
                return true;
            } else {
                errorMsg.classList.remove('d-none')
                failMsg.classList.add('d-none')
                successMsg.classList.add('d-none')
                clearInfo();
                return false;
            }
        }

    }


function clearInfo() {

    email.value = '';
    password.value = '';
}





}