//Check whether a number is even or odd
function checkEvenOdd(num) {
    if (num % 2 == 0) {
        console.log("Even Number");
    } else {
        console.log("Odd Number");
    }
}

checkEvenOdd(10);


//Find the largest of three numbers

function findLargest(a, b, c) {
    if (a > b && a > c) {
        console.log("Largest Number:", a);
    } else if (b > a && b > c) {
        console.log("Largest Number:", b);
    } else {
        console.log("Largest Number:", c);
    }
}

findLargest(10, 25, 15);


//Reverse a string

function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result = result + str[i];
    }

    console.log("Reversed String:", result);
}

reverseString("hello");

//Find the factorial of a number

function findFactorial(num) {
    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }

    console.log("Factorial:", fact);
}

findFactorial(5);


//Check whether a number is prime


function checkPrime(num) {
    let count = 0;

    if (num <= 1) {
        console.log("Not a Prime Number");
        return;
    }

    for (let i = 1; i <= num; i++) {
        if (num % i == 0) {
            count++;
        }
    }

    if (count == 2) {
        console.log("Prime Number");
    } else {
        console.log("Not a Prime Number");
    }
}

checkPrime(7);


//Print the Fibonacci series

function fibonacci(n) {
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        console.log(a);

        let c = a + b;
        a = b;
        b = c;
    }
}

fibonacci(7);


//Find the largest and smallest numbers in an array

class ArrayNumbers {
    constructor(arr) {
        this.arr = arr;
    }

    findLargestSmallest() {
        let largest = this.arr[0];
        let smallest = this.arr[0];

        for (let i = 1; i < this.arr.length; i++) {
            if (this.arr[i] > largest) {
                largest = this.arr[i];
            }

            if (this.arr[i] < smallest) {
                smallest = this.arr[i];
            }
        }

        console.log("Largest Number:", largest);
        console.log("Smallest Number:", smallest);
    }
}

let obj1 = new ArrayNumbers([10, 5, 25, 2, 15]);
obj1.findLargestSmallest();


//Remove duplicate values from an array
class RemoveDuplicates {
    constructor(arr) {
        this.arr = arr;
    }

    remove() {
        let result = [];

        for (let i = 0; i < this.arr.length; i++) {
            let found = false;

            for (let j = 0; j < result.length; j++) {
                if (this.arr[i] == result[j]) {
                    found = true;
                    break;
                }
            }

            if (found == false) {
                result.push(this.arr[i]);
            }
        }

        console.log("Array after removing duplicates:", result);
    }
}

let obj2 = new RemoveDuplicates([1, 2, 2, 3, 4, 4, 5]);
obj2.remove();



//Count vowels in a string

function countVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            count++;
        }
    }

    console.log("Number of Vowels:", count);
}

countVowels("JavaScript");


//Find the sum of all numbers in an array

class ArraySum {
    constructor(arr) {
        this.arr = arr;
    }

    findSum() {
        let sum = 0;

        for (let i = 0; i < this.arr.length; i++) {
            sum = sum + this.arr[i];
        }

        console.log("Sum of Array:", sum);
    }
}

let obj3 = new ArraySum([10, 20, 30, 40, 50]);
obj3.findSum();