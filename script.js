let btn=document.getElementById('submit');

function addTwoNumbers(){
    let firstNumber=parseFloat(document.getElementById('firstNumber').value)
    let secondNumber=parseFloat(document.getElementById('secondNumber').value)

if(isNaN(firstNumber)){
     document.getElementById('result').textContent="please enter a valid first number";
     return;
}
if(isNaN(secondNumber)){
    document.getElementById('result').textContent="please enter a valid second number";
    return;
}
    let sum=firstNumber + secondNumber;
    document.getElementById("result").textContent=sum;
    return;
}
function compareNumbers() {
    let firstNumber = parseFloat(document.getElementById('firstNumber').value);
    let secondNumber = parseFloat(document.getElementById('secondNumber').value);
    let result = document.getElementById('result');

    if (isNaN(firstNumber) || isNaN(secondNumber)) {
        result.textContent = "Please enter valid numbers.";
        return;
    }

    if (firstNumber > secondNumber) {
        result.textContent = "The first number (" + firstNumber + ") is greater than the second number: "  + secondNumber ;
    } else if (secondNumber > firstNumber) {
        result.textContent = "The second number (" + secondNumber + ") is greater than the first number:  " + firstNumber;
    } else {
        result.textContent = "Both numbers are equal.";
    }
}

// Single click → add numbers
btn.addEventListener('click', addTwoNumbers);

// Double click → compare numbers
btn.addEventListener('dblclick', compareNumbers);


