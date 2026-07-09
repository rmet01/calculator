function add(a, b){
    console.log(a + b);
    return a + b
};

function subtract(a, b){
    console.log(a - b);
    return a - b
};

function multiply(a, b){
    console.log(a * b);
    return a * b
};

function divide(a, b){
    console.log(a / b);
    return a / b
};

const operations = {
    "add": add,
    "subtract": subtract,
    "multiply": multiply,
    "divide": divide,
}


let dispNumber1 = 0;
let dispNumber2 = 0;
let dispOperator = "";

function operate(a, b, operator){
    return operations[operator](a, b)
}

operate(2, 5, "add")