function validateData() {
    // Dapetin Value dari Input
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confpassword = document.getElementById("confpassword").value;
    var agreement = document.getElementById("agreement");
    var male = document.getElementById("male");
    var female = document.getElementById("female");

    // Seperti if di C
    var gender = male.checked ? "Lanang" : "Non-Lanang";

    if (name.length < 5) {
        alert("Name must be at least 5 words!!");
    } else if (!email.endsWith("@gmail.com")) {
        alert("Email need to use @gmail.com");
    } else if (checkAlphanumeric(password) === false) {
        alert("Password need to be alpha and numeric");
    } else if (password != confpassword) {
        alert("Cofirmation denied");
    } else if (!male.checked && !female.checked) {
        alert("Gender must be chosen");
    } else if (!agreement.checked) {
        alert("Please check the agreement");
    } else {
        alert("Registration Succes");
        resetForm(); // Panggil fungsi resetForm ketika registrasi berhasil
        goToHomePage();
    }
}

function checkAlphanumeric(password) {
    var isAlphabet = false;
    var isNumber = false;

    for (var i = 0; i < password.length; i++) {
        // isNaN = is Not a Number
        if (isNaN(password[i])) {
            isAlphabet = true;
        } else {
            isNumber = true;
        }

        if (isAlphabet === true && isNumber === true) {
            return true;
        }
    }
    return false;
}

function resetForm() {
    document.getElementById("name").value = '';
    document.getElementById("email").value = '';
    document.getElementById("password").value = '';
    document.getElementById("confpassword").value = '';
    document.getElementById("agreement").checked = false;
    document.getElementById("male").checked = false;
    document.getElementById("female").checked = false;
}

function goToHomePage() {
    window.location.href = "home.html"; // Ganti "home.html" dengan URL halaman home Anda
}