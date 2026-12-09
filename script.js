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
    if (b == 0) {
        return "Broski we dont divide things with 0";
    } else {
        return a/b;   
    }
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

    if (isNumber){
        if ((equation.textContent == 0) || (/[a-zA-Z]/.test(equation.textContent))){
            equation.textContent = "";
        }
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
    } else if ((!(isNumber)) && (num !== '=') && (num !== "x")){
        a = Number(equation.textContent);
        equation.textContent = "";
        operaterPressed = true;
        c = num;
    } else if (num == 'x'){
        equation.textContent = 0;
        a = "";
        b = "";
        c = null;
    }
}

butts.forEach(button =>{
    button.addEventListener("click", identifyNum)
});