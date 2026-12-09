const equation = document.querySelector('#equation');
const answer = document.querySelector('#answer');
const butts = document.querySelectorAll('button');
let a = "";
let b = "";
let c = null;
let result = 0;
let operaterPressed = false;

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
    let isNumber = ((num >= 0) && (num <= 9));

    // les see how stupid this one isisisisis heh
    if (isNumber){
        equation.textContent += num;
    } else if (num == '=' ) {
        if (operaterPressed){
            b = Number(equation.textContent);
            equation.textContent = operate(a,b,c);
            console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${operate(a,b,c)}`);
            a = Number(equation.textContent);
            operaterPressed = false;
        } else {
            equation.textContent = operate(a,b,c);
            console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${operate(a,b,c)}`);
            a = Number(equation.textContent);
        }        
    } else if ((!(isNumber)) || (num !== '=')) {
        a = Number(equation.textContent);
        equation.textContent = "";
        operaterPressed = true;
    }

    if ((!(isNumber)) && (num !== '=')) {
        c = num;
    }
}

butts.forEach(button =>{
    button.addEventListener("click", identifyNum)
});