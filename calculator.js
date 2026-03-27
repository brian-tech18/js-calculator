let calculation = []; 
function add(num1, num2){
    let result = num1 + num2;
    calculation.push(num1 + " + " + num2 + " = " + result);
    return result;
}

function subtract(num1, num2){
    let result = num1 - num2;
    calculation.push(num1 + " - " + num2 + " = " + result);
    return result;
}

function multiply(num1, num2){
    let result = num1 * num2;
    calculation.push(num1 + " * " + num2 + " = " + result);
    return result;
}

function divide(num1, num2){
    if (num2 == 0){
        return "You cannot divide by zero!";
    }
    
    let result = num1 / num2;
    calculation.push(num1 + " / " + num2 + " = " + result);
    return result;
}

function showAllHistory(){
    for (let x = 0; x < calculation.length; x++){
        console.log(calculation[x]);
    }
}

console.log("Adding:" + add(10, 5));
console.log("Subtracting:" + subtract(20, 10));
console.log("Multiplying:" + multiply(4, 5));
console.log("Dividing:" + divide(100, 2));

showAllHistory();

