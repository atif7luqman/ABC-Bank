/*
===========================================
storage.js
Handles all localStorage operations
===========================================
*/

const STORAGE_KEY = "bankAccounts";
const CURRENT_USER = "currentUser";

/*
------------------------------------------
Accounts
------------------------------------------
*/

function getAccounts() {

    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];

}

function saveAccounts(accounts) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(accounts)
    );

}

/*
------------------------------------------
Current User
------------------------------------------
*/

function setCurrentUser(accountNo) {

    localStorage.setItem(
        CURRENT_USER,
        accountNo
    );

}

function getCurrentUser() {

    return localStorage.getItem(CURRENT_USER);

}

function logoutUser() {

    localStorage.removeItem(CURRENT_USER);

}

/*
------------------------------------------
Find Account
------------------------------------------
*/

function findAccount(accountNo) {

    const accounts = getAccounts();

    return accounts.find(
        account => account.accountNo === accountNo
    );

}

/*
------------------------------------------
Update Account
------------------------------------------
*/

function updateAccount(updatedAccount) {

    const accounts = getAccounts();

    const index = accounts.findIndex(

        account => account.accountNo === updatedAccount.accountNo

    );

    if(index !== -1){

        accounts[index] = updatedAccount;

        saveAccounts(accounts);

    }

}

/*
------------------------------------------
Delete Account (Future Use)
------------------------------------------
*/

function deleteAccount(accountNo){

    let accounts = getAccounts();

    accounts = accounts.filter(

        account => account.accountNo !== accountNo

    );

    saveAccounts(accounts);

}