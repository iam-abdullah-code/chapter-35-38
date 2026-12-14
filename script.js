// chapter-35-38

// question 1

function functionName() {
  let currentTime = new Date();

  console.log(currentTime);
}
functionName();

/// question 2

function Name() {
  let firstName = "Abdullah ";
  let lastName = "Naeem";
  let fullName = firstName + lastName;

  console.log(fullName);
}

Name();

// question 3

function addNum(num1, num2) {
  let sumNum = Number(num1) + Number(num2);
  return sumNum;
}

let result = addNum(12, 3);
console.log("Sum:", result);

// question 4

function calculator(num1, num2, operator) {
  let n1 = Number(num1);
  let n2 = Number(num2);

  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    return "Invalid number input";
  }

  if (operator === "+") {
    return n1 + n2;
  } else if (operator === "-") {
    return n1 - n2;
  } else if (operator === "*") {
    return n1 * n2;
  } else if (operator === "/") {
    return n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
  } else {
    return "Invalid operator";
  }
}

let calcResult = calculator(12, 4, "*");
console.log("Result:", calcResult);

// question 5

function squareNumber(value) {
  return value ** 2;
}

let sqResult = squareNumber(6);
console.log(sqResult);



// question 6
function factorial(n) {
  let num = Number(n);

  if (Number.isNaN(num) || num < 0 || !Number.isInteger(num)) {
    return "Please enter a non-negative integer";
  }

  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

let factResult = factorial(5);
console.log("Factorial:", factResult);


// question 7

function count(start,end){
    for(let i = 0; i<10; i++){
        console.log(i);

       
        
    }
}

 count(0,11);

 // question 8

function calculateHypotenuse(base, perpendicular) {
  function calculateSquare(num) {
    return num ** 2;
  }

  let sumOfSquares = calculateSquare(base) + calculateSquare(perpendicular);
  return Math.sqrt(sumOfSquares);
}

let hypo = calculateHypotenuse(3, 4);
console.log(hypo);




// question 9

function calculateCircumference(radius) {

       let circumference = 2 * Math.PI * radius;
       return circumference;
}

function calculateCircleArea(radius) {
       let area = Math.PI * radius ** 2;
       return area;
}


let resultCircumference = calculateCircumference(5);
console.log("Circumference:", resultCircumference);

let resultArea = calculateCircleArea(5);
console.log("Area:", resultArea);


