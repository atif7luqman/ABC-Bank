/*
=====================================
utils.js
Helper Functions
=====================================
*/

/*
-------------------------------------
Generate Account Number
100001
100002
100003
-------------------------------------
*/

function generateAccountNumber(){

    const accounts = getAccounts();

    if(accounts.length === 0){

        return "100001";

    }

    const lastAccount = accounts[accounts.length-1];

    return (Number(lastAccount.accountNo)+1).toString();

}


/*
-------------------------------------
Date & Time
-------------------------------------
*/

function getCurrentDateTime(){

    return new Date().toLocaleString();

}


/*
-------------------------------------
Currency
-------------------------------------
*/

function formatCurrency(amount){

    return "Rs. " + Number(amount).toLocaleString();

}


/*
-------------------------------------
Transaction Object
-------------------------------------
*/

function createTransaction(

    type,
    amount,
    balance,
    description=""

){

    return{

        id:Date.now(),

        type:type,

        amount:Number(amount),

        balance:Number(balance),

        description:description,

        date:getCurrentDateTime()

    };

}


/*
-------------------------------------
Validation
-------------------------------------
*/

function accountExists(accountNo){

    return findAccount(accountNo)!=null;

}


function cnicExists(cnic){

    const accounts=getAccounts();

    return accounts.some(

        account=>account.cnic===cnic

    );

}


/*
-------------------------------------
Alert Helpers
-------------------------------------
*/

function showSuccess(message){

    alert(message);

}


function showError(message){

    alert(message);

}


/*
-------------------------------------
Password Validation
-------------------------------------
*/

function validatePassword(password){

    return password.length>=4;

}


/*
-------------------------------------
Amount Validation
-------------------------------------
*/

function validateAmount(amount){

    return !isNaN(amount) && Number(amount)>0;

}


/*
-------------------------------------
Phone Validation
-------------------------------------
*/

function validatePhone(phone){

    return phone.length>=11;

}


/*
-------------------------------------
CNIC Validation
-------------------------------------
*/

function validateCNIC(cnic){

    return cnic.length===13;

}


/*
-------------------------------------
Balance Check
-------------------------------------
*/

function hasEnoughBalance(

    balance,

    amount

){

    return Number(balance)>=Number(amount);

}