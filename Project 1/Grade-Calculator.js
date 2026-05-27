"use strict";

let num1 = 60;
function gradeCalculator() {
    if (num1 >= 90) {
        console.log("A Grade");
    }
    else if (num1 >= 75) {
        console.log("B Grade");
    }
    else if (num1 >= 50) {
        console.log("C Grade");
    }
    else if (num1 >= 33) {
        console.log("D Grade");
    }
    else {
        console.log("You are fail");
    }
}
gradeCalculator();
