const equation = document.querySelector('#equation');
const answer = document.querySelector('#answer');
const butts = document.querySelectorAll('button');
let a = "";
let b = "";
let c = null;
let result = 0;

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
    let operaterPressed = false;

    // les see how stupid this one isisisisis heh
    if (isNumber){
        equation.textContent += num;
    } else if (num == '=') {
        if (operaterPressed){
        b = Number(equation.textContent);
        } //else {
        //     equation.textContent = operate(a,b,c);
        //     console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${operate(a,b,c)}`);
        //     a = Number(equation.textContent);
        // }
        equation.textContent = operate(a,b,c);
        console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${operate(a,b,c)}`);
        a = Number(equation.textContent);
        
    } else if ((!(isNumber)) || (num == '=')) {
        a = Number(equation.textContent);
        equation.textContent = "";
    }

    if ((!(isNumber)) && (num !== '=')) {
        c = num;
        operaterPressed = true;
    }
    

    // bodo version 2
    // if (isNumber){
    //     if (c === null){
    //         a += num;
    //     } else {
    //         if (operaterPressed){
    //             b = 0;
    //             b = num;
    //             operaterPressed = false;
    //         } else {
    //             b += num;                
    //         }
    //     }
    // } else if ((num !== '=') && !(isNumber)){
    //     c = num;
    //     operaterPressed = true;
    // }

    // if (!(num == '=') || !(num == 'x')){
    //     equation.textContent += num;        
    // }

    // if (num == '='){
    //     let result = operate(Number(a),Number(b),c)
    //     equation.textContent = result;
    //     console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${result}`);
    //     a = Number(equation.textContent);
    //     operaterPressed = false;
    //     console.log(`a = ${a} b = ${b} c = ${c} , ${a} ${c} ${b} = ${result}`);
    // }

    // if (num == 'x'){
    //     equation.textContent = "";
    //     answer.textContent = "";
    //     a = 0;
    //     b = 0;
    //     c = null;
    // }

    // bodo version1

    // if (num !== '='){
    //     equation.textContent += num;
    // }
    // if ((num === '=')){
    //     c = String(equation.textContent
    //             .split("")
    //             .filter(operator => {return !((operator >= 0) && (operator <= 9))}));
    //     let nums = equation.textContent.split(/[\+\-\*\/]/);
    //     a = Number(nums[0]);
    //     b = Number(nums[1]);

    //     answer.textContent = operate(a,b,c);
    // }
}

butts.forEach(button =>{
    button.addEventListener("click", identifyNum)
});