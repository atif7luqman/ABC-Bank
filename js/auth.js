/*
=========================================
auth.js
Handles Registration & Login
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // Register Page
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", registerUser);

    }

    // Login Page
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", loginUser);

    }

});


/*
=========================================
Register User
=========================================
*/

function registerUser(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const cnic = document.getElementById("cnic").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const password = document.getElementById("password").value;

    const deposit = Number(document.getElementById("deposit").value);

    // -----------------------------
    // Validation
    // -----------------------------

    if (name === "") {

        showError("Name is required.");

        return;
    }

    if (!validateCNIC(cnic)) {

        showError("CNIC must contain exactly 13 digits.");

        return;
    }

    if (cnicExists(cnic)) {

        showError("CNIC already registered.");

        return;
    }

    if (!validatePhone(phone)) {

        showError("Phone number is invalid.");

        return;
    }

    if (!validatePassword(password)) {

        showError("Password must contain at least 4 characters.");

        return;
    }

    if (deposit < 0) {

        showError("Invalid initial deposit.");

        return;
    }

    // -----------------------------
    // Generate Account
    // -----------------------------

    const accountNo = generateAccountNumber();

    const account = {

        accountNo: accountNo,

        name: name,

        cnic: cnic,

        phone: phone,

        password: password,

        balance: deposit,

        transactions: []

    };

    // Initial Deposit Transaction

    if (deposit > 0) {

        account.transactions.push(

            createTransaction(

                "Deposit",

                deposit,

                deposit,

                "Initial Deposit"

            )

        );

    }

    const accounts = getAccounts();

    accounts.push(account);

    saveAccounts(accounts);

    showSuccess(

        "Account Created Successfully!\n\n" +

        "Your Account Number is:\n\n" +

        accountNo

    );

    window.location.href = "index.html";

}


/*
=========================================
Login User
=========================================
*/

function loginUser(event) {

    event.preventDefault();

    const accountNo = document.getElementById("accountNo").value.trim();

    const password = document.getElementById("password").value;

    const account = findAccount(accountNo);

    if (!account) {

        showError("Account not found.");

        return;

    }

    if (account.password !== password) {

        showError("Incorrect password.");

        return;

    }

    setCurrentUser(account.accountNo);

    showSuccess("Login Successful!");

    window.location.href = "dashboard.html";

}


/*
=========================================
Logout
=========================================
*/

function logout() {

    logoutUser();

    window.location.href = "index.html";

}