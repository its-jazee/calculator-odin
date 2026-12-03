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

const output = document.querySelector('.output');
// const sums = document.querySelector('#sum');
// const subtracts = document.querySelector('#subtract');
// const mul = document.querySelector('#multiply');
// const div = document.querySelector('#divide');
// const one = document.querySelector('#one');
// const two = document.querySelector('#two');
// const three = document.querySelector('#three');
// const four = document.querySelector('#four');
// const five = document.querySelector('#five');
// const six = document.querySelector('#six');
// const seven = document.querySelector('#seven');
// const eight = document.querySelector('#eight');
// const nine = document.querySelector('#nine');
// const zero = document.querySelector('#zero');
// const equals = document.querySelector('#equals');
// const clear = document.querySelector('#clear');
const butts = document.querySelectorAll('button');

function identifyNum(event){
    let num = event.target.textContent;
    if (num !== '='){
        output.textContent += num;
    }

    if (num == 'x'){
        output.textContent = "";
    }

    if ((num === '=')){
        let c = String(output.textContent
                .split("")
                .filter(operator => {return !((operator >= 0) && (operator <= 9))}));
        let nums = output.textContent.split(/[\+\-\*\/]/);
        console.log(nums)
        let a = Number(nums[0]);
        let b = Number(nums[1]);
        
        console.log(c)

        output.textContent = operate(a,b,c);
    }
    // output.textContent = event.target.textContent;
}

butts.forEach(button =>{
    button.addEventListener("click", identifyNum)
});

// sums.addEventListener("click", () => {
//     output.textContent = "huh..I CHANGED ?!";
// });

let numA = 0;
let numB = 0;
let operator = "";

console.log(operate(3,2,"+"));