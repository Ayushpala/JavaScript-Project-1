"use strict";
let num1 = 2000;
let ans;

function leapYear() {
    if ((num1 % 4 == 0 && num1 % 100 != 0) || num1 % 400 == 0) {
        console.log("leap year");
    }
    else {
        console.log("Not leap year");
    }
}

leapYear();
