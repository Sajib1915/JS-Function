//..............function syntax...........
function sum(a, b){
    const result = a + b;
    return result;
}
const total = sum(10, 20);
console.log(total);

//One more example
function macherTorkari(mach, shobji, mosla){
    // rannar nirdeshonaboli(recipe)
    console.log('tel gorom koron');
    console.log('moshla podan');
    console.log('shobji din');
    console.log(mach + 'din');

    //ranna seshe
    const rannaShesh = 'macher torkari ready';
    return rannaShesh;
}
const result = macherTorkari('ilish', 'alu', 'mashla');
console.log(result);// folafol print korbe 'macher torkari ready'

//..........function.js...........
const price = 45;

// function declare
function fanOffKor(){
    console.log('bosa theke uthe dara');
    console.log('walk towards the switch');
    console.log('click the switch to off of the Fan');
}

// call the function
fanOffKor();


// function name(){
// 
// }

function brushTeeth(){
    console.log('pick up the brush');
    console.log('add paste');
    console.log('2 min goso and goso and fena felo');
}

// call the function
brushTeeth();
console.log('------------')
console.log('------------')
console.log('------------')
console.log('tom tom ta to');
brushTeeth();


//..............parameter.js...........
function vaatKhao() {
    console.log('hand wash kore aso');
    console.log('boso');
    console.log('plate e khabar dhabar nao');
    console.log('gopat gopat kore khao');
}

// vaatKhao();


// 3 --> 3*3 = 9
// 4 --> 4*4 = 16
// 5 --> 5*5 = 25
// 11 --> 11*11 = 121

function square(number) {
    console.log('value of the number parameter', number);
    const borgo = number * number;
    console.log('square of the given number is: ', borgo);
}
square(4);
console.log('--------------')
square(12);
square(5);
square(405);

function add(num1, num2) {
    const sum = num1 + num2;
    console.log(sum);
}

add(5, 71);
add(65, 31);


function addAll(a, b, c, d, e) {
    const total = a + b + c + d + e;
    console.log(a, b, c, d, e);
    console.log(total);
}

addAll(3, 4, 6, 7);
addAll(3, 4, 6, 7, 8);

//.............arguments.js............
function doubleIt (number){
    const doubled = number * 2;
    console.log(number, doubled);
}

console.log('I will call the function')
doubleIt(15);
console.log('------------------');
doubleIt(88);
console.log('-----------------');
doubleIt(873);
// variablble pass kore function call kora
const number = 55;
doubleIt(number);
const money = 112;
doubleIt(money);


// 
function difference (num1, num2){
    const diff = num1 - num2;
    console.log(num1, num2, 'difference is', diff);
}
const fatherAge = 40;
const myAge = 10;

difference(fatherAge, myAge);

//.............return.js............
function tenTimes(number) {
    const result = number * 10;
    return result;
}

function cutHalf(number) {
    const half = number / 2;
    return half;
}

tenTimes(5);

const output = +tenTimes(5);
console.log('output', output);

const bigNumber = tenTimes(99);

//............recap.js............
function add(price1, price2) {
    const total = price1 + price2;
    return total;
}

const bill = add(5, 80);
// same as
function add2(price1, price2) {
    return price1 + price2;
}

const bill2 = add2(5, 80);

console.log(bill, bill2);

function doMath(num1, num2) {
    const sum = num1 + num2;
    const diff = num1 - num2;
    const multiply = sum * diff;
    const result = multiply / 2;
    return result;
}

const result1 = doMath(10, 5);
console.log(result1);

//.............conditional_return.js............
function isEven(number) {
    if (number % 2 === 0){
        return true;
    }
    else {
        return false;
    }
}

// console.log(isEven(5));
// console.log(isEven(110));

function isOdd(number){
    if(number % 2 === 1){
        return true;
    }
    return false;
}

console.log(isOdd(10));
console.log(isOdd(7));

//..........various-params.js............
/**
 * for a given string tell me whether it has even number of characters or not
 * 
*/

function evenSizedString(str) {
    const size = str.length;
    console.log(str, size);
    if (size % 2 === 0) {
        console.log('even size');
        return true;
    }
    else{
        console.log('odd size');
        return false;
    }
}

// evenSizedString('Dhaka');
// evenSizedString('faka');

function doubleOrTriple(number, doDouble){
    if(doDouble === true){
        const result = number * 2;
        return result;
    }
    else{
        const result = number * 3;
        return result;
    }
}

// console.log(doubleOrTriple(5, true));
// console.log(doubleOrTriple(5, false));


function numberOfElements(numbers){
    const len = numbers.length;
    return len;
}

// numberOfElements([12, 45, 78,45,121254,4,5])

function getAge(person){
    const age = person.age;
    return age;
}

//...........array-operation.js............
/**
 * Objective: write a function to give me the sum of all numbers in an array
 * step-1: declare a function
 * step-2: call check whether the function  is called properly
 * step-3: set a parameter(s)
 * step-4: pas the parameter(s), check whether parameter is passed in a proper format
 * step-5: do the function tasks (step by step)
*/

function sumOfNumbers(numbers) {
    let sum = 0;
    for(const number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum;
}
const numbs = [4, 2, 1, 6];
const sum = sumOfNumbers(numbs);
console.log('Sum of numbers is', sum);

//..............even-only.js...........
/**
 * create function that will return only the even numbers
 * return the sum of even numbers
*/

function evenNumbersOnly(numbers) {
    const evens = [];
    for (const number of numbers) {
        if (number % 2 === 0) {
            console.log(number);
            evens.push(number);
        }
    }
    return evens;
}

const numbers = [5, 8, 91, 24, 6];
// const evens = evenNumbersOnly(numbers);
// console.log('even numbers are', evens)

function sumOfEvenNumbers(numbers) {
    let sum = 0;
    for (const number of numbers) {
        if (number % 2 === 0) {
            console.log(number);
            sum = sum + number;
        }
    }
    return sum;
}

const sum = sumOfEvenNumbers(numbers);

console.log('sum of the even numbers is', sum);



