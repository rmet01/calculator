function add(a, b){
    return a + b
};

function subtract(a, b){
    return a - b
};

function multiply(a, b){
    return a * b
};

function divide(a, b){
    return a / b
};

const operations = {
    "add": add,
    "subtract": subtract,
    "multiply": multiply,
    "divide": divide,
}

const digits = {
    num1:"1",
    num2:"2",
    num3:"3",
    num4:"4",
    num5:"5",
    num6:"6",
    num7:"7",
    num8:"8",
    num9:"9",
    num0:"0",
}

let a = "";
let b = "";
let operator = "";
let numID = "";

const digitbuttons = document.querySelectorAll(`.digit`)
const operatorbuttons = document.querySelectorAll(`.operator`)
const display = document.querySelector(`#displayText`)
const equals = document.querySelector(`#equals`)
const clear = document.querySelector(`#clear`)
const dot = document.querySelector(`#dot`)
const del = document.querySelector(`#del`)

/*
The variable a is only given a value via button press when it's the first digit choice
or the calculator has been cleared or the = button has been pressed. After the first go, 
a is kept as a running value and the button presses only change the value of b.
*/

digitbuttons.forEach(digit =>{
    digit.addEventListener("click", (e) =>{
        if (operator === ""){ 
            numID = e.target.id;
            a = String(a) + digits[numID];
            display.textContent = a
        } 
        else if (operator != ""){
            numID = e.target.id;
            b = String(b) + digits[numID]
            display.textContent = b
        }
    })
})


operatorbuttons.forEach(oper =>{
    oper.addEventListener("click", (e) => {
        if (b === "0" && operator === "divide"){
            display.textContent = "whoops"
        }
        else if (a != "" && b != "" && operator != "") {
            a = operate(a, b, operator)
            display.textContent = Math.round(a * 100) / 100
            b = "" 
        }
        if (a != "")
            operator = e.target.id
        
        })
})

dot.addEventListener("click", () => {
    if (operator === "" && a.includes(".") === false){
        a = String(a) + ".";
        display.textContent = a;
    }
    if (operator != "" && b.includes(".") === false){
        b = String(b) + ".";
        display.textContent = b;
    }
})

del.addEventListener("click", () => {
    if (operator === ""){
        a = a.slice(0, (a.length-1));
        display.textContent = a
    }
    else if (operator != "" && b != ""){
        b = b.slice(0, (b.length-1));
        display.textContent = b
    }
})

equals.addEventListener("click", () => {
    if (b === "0" && operator === "divide"){
        display.textContent = "oh no"
    }    
    else if (a != "" && b != "" && operator != "") {
            a = operate(a, b, operator)
            display.textContent = Math.round(a * 100) / 100
            b = "" 
    }
    else if (b === ""){
        display.textContent = Math.round(a * 100) / 100;
    }
})

clear.addEventListener("click", () => {
    a = "";
    b = "";
    operator = "";
    numID = "";
    display.textContent = "";

})

/*
To add keyboard support the .key's are mapped to the existing objects, 
and then the existing buttons are clicked via .click() based on which key is returned from the keymap.
*/

document.addEventListener("keydown", (e) => {
    const keyMap = {
        "1": "num1", 
        "2": "num2", 
        "3": "num3", 
        "4": "num4", 
        "5": "num5",
        "6": "num6", 
        "7": "num7", 
        "8": "num8", 
        "9": "num9", 
        "0": "num0",
        "+": "add",
        "-": "subtract",
        "*": "multiply",
        "/": "divide",
        ".": "dot",
        "Enter": "equals",
        "=": "equals",
        "Backspace": "del",
        "Escape": "clear"
    };
    let buttonId = keyMap[e.key];
    if (buttonId) {
        let button = document.getElementById(buttonId);
        button.click();
    }
})

function operate(a, b, op){
    let result = operations[op](Number(a), Number(b));
    return result
}