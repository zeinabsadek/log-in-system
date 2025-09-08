

var Name = document.getElementById('NameInput')
var email = document.getElementById("EmailInput")
var password = document.getElementById("passwordInput")
var successMsg = document.getElementById("successMsg")
var failMsg = document.getElementById('failMsg')
var errorMsg = document.getElementById("errorMsg")



var loginInfo = [];

if (localStorage.getItem('loginInfo') != null) {
    loginInfo = JSON.parse(localStorage.getItem('loginInfo'));
}

function info() {



    if (validateName() && validateEmail() && validatePassword()) {
        var product = {
            name: Name.value,
            email: email.value,
            password: password.value,

        }

       
for (var i = 0; i < loginInfo.length; i++) {
    if (loginInfo[i].name === Name.value) {  // lowercase 'name'
        if (loginInfo[i].email === email.value) {
            if (loginInfo[i].password === password.value) {
                errorMsg.classList.remove('d-none');
                successMsg.classList.add('d-none');
                failMsg.classList.add('d-none');
                return false;
            } else {
                errorMsg.classList.add('d-none');
                failMsg.classList.add('d-none');
                successMsg.classList.remove('d-none');
                clearInfo();
                return false;
            }
        }
    }
}


        loginInfo.push(product)

        localStorage.setItem('loginInfo', JSON.stringify(loginInfo))



        clearInfo()


        console.log(loginInfo);
    }

  else{
    failMsg.classList.remove('d-none')
    errorMsg.classList.add('d-none')
    successMsg.classList.add('d-none')
  }

}

function clearInfo() {
    Name.value = '';
    email.value = '';
    password.value = '';
    
}


function validateName() {
    var regex = /^[A-Z][a-z]{1,20}$/;

    if (regex.test(Name.value)) {
        Name.classList.remove('is-invalid');
        Name.classList.add('is-valid');

        return true
    } else {
        Name.classList.add('is-invalid');
        Name.classList.remove('is-valid');

        return false
    }
}


function validateEmail() {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (regex.test(email.value)) {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');

        return true
    } else {
        email.classList.add('is-invalid');
        email.classList.remove('is-valid');

        return false
    }
}

function validatePassword() {
    var regex = /^[A-Z][1-9][a-z]{0,8}$/;


    if (regex.test(password.value)) {
        password.classList.remove('is-invalid');
        password.classList.add('is-valid');

        return true
    } else {
        password.classList.add('is-invalid');
        password.classList.remove('is-valid');

        return false
    }
}


