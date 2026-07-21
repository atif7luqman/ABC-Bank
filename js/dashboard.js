/*
====================================
Dashboard
====================================
*/

let currentAccount;

window.onload = function () {

    const accountNo = getCurrentUser();

    if (!accountNo) {

        window.location.href = "index.html";

        return;

    }

    currentAccount = findAccount(accountNo);

    loadDashboard();

};


/*
====================================
Load Dashboard
====================================
*/

function loadDashboard() {

    document.getElementById("accountNo").innerText =
        currentAccount.accountNo;

    document.getElementById("accountName").innerText =
        currentAccount.name;

    document.getElementById("balance").innerText =
        formatCurrency(currentAccount.balance);

    loadTransactions();

}


/*
====================================
Deposit
====================================
*/

function depositMoney() {

    const amount = Number(
        document.getElementById("depositAmount").value
    );

    if (!validateAmount(amount)) {

        showError("Invalid Amount");

        return;

    }

    currentAccount.balance += amount;

    currentAccount.transactions.push(

        createTransaction(
            "Deposit",
            amount,
            currentAccount.balance
        )

    );

    updateAccount(currentAccount);

    loadDashboard();

    document.getElementById("depositAmount").value = "";

}


/*
====================================
Withdraw
====================================
*/

function withdrawMoney() {

    const amount = Number(
        document.getElementById("withdrawAmount").value
    );

    if (!validateAmount(amount)) {

        showError("Invalid Amount");

        return;

    }

    if (!hasEnoughBalance(currentAccount.balance, amount)) {

        showError("Insufficient Balance");

        return;

    }

    currentAccount.balance -= amount;

    currentAccount.transactions.push(

        createTransaction(
            "Withdraw",
            amount,
            currentAccount.balance
        )

    );

    updateAccount(currentAccount);

    loadDashboard();

    document.getElementById("withdrawAmount").value = "";

}


/*
====================================
Transfer
====================================
*/

function transferMoney() {

    const receiverNo =
        document.getElementById("receiverAccount").value;

    const amount = Number(
        document.getElementById("transferAmount").value
    );

    if (!validateAmount(amount)) {

        showError("Invalid Amount");

        return;

    }

    if (receiverNo === currentAccount.accountNo) {

        showError("Cannot transfer to yourself");

        return;

    }

    let receiver = findAccount(receiverNo);

    if (!receiver) {

        showError("Receiver not found");

        return;

    }

    if (!hasEnoughBalance(currentAccount.balance, amount)) {

        showError("Insufficient Balance");

        return;

    }

    // Sender

    currentAccount.balance -= amount;

    currentAccount.transactions.push(

        createTransaction(

            "Transfer",

            amount,

            currentAccount.balance,

            "Sent to " + receiver.accountNo

        )

    );

    // Receiver

    receiver.balance += amount;

    receiver.transactions.push(

        createTransaction(

            "Received",

            amount,

            receiver.balance,

            "Received from " +
            currentAccount.accountNo

        )

    );

    updateAccount(currentAccount);

    updateAccount(receiver);

    loadDashboard();

    document.getElementById("receiverAccount").value = "";

    document.getElementById("transferAmount").value = "";

}


/*
====================================
Transaction History
====================================
*/

function loadTransactions() {

    const body = document.getElementById("historyBody");

    body.innerHTML = "";

    currentAccount.transactions
        .slice()
        .reverse()
        .forEach(function (transaction) {

            body.innerHTML += `

            <tr>

                <td>${transaction.date}</td>

                <td>${transaction.type}</td>

                <td>${formatCurrency(transaction.amount)}</td>

                <td>${formatCurrency(transaction.balance)}</td>

            </tr>

            `;

        });

}