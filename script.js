const equation = document.querySelector('#equation');
const answer = document.querySelector('#answer');
const butts = document.querySelectorAll('button');
let a = 0;
let b = 0;
let operator = "";

function sum(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function division(a,b){
    return a/b;
}

function operate(a,b,c){
    switch (c){
        case "+":
            return sum(a,b);
        case "-":
            return subtract(a,b);
        case "*":
            return multiply(a,b);
        case "/":
            return division(a,b);
        default:
            return "Error";
    }
}

function identifyNum(event){
    let num = event.target.textContent;
    if (num !== '='){
        equation.textContent += num;
    }

    if (num == 'x'){
        equation.textContent = "";
        answer.textContent = "";
    }

    if ((num === '=')){
        c = String(equation.textContent
                .split("")
                .filter(operator => {return !((operator >= 0) && (operator <= 9))}));
        let nums = equation.textContent.split(/[\+\-\*\/]/);
        a = Number(nums[0]);
        b = Number(nums[1]);

        answer.textContent = operate(a,b,c);
    }
}

butts.forEach(button =>{
    button.addEventListener("click", identifyNum)
});

operate(a,b,c);