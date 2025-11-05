// // alert("welcome to your script")

// console.log("this message will appear on the console");

// alert("hello")
// let name = prompt("what is your name ")
// alert("Welcome to JavaScript")

// console.log("This message will appear on the console")

// alert("Hello")
// let name = prompt("What is your name?")
// confirm("Are you sure ?")


// let names = "daniel"
// let number =  25;
// let isPresent = true;
// let num = 0.8578;
// console.log(typeof names);
// console.log(typeof age);
// console.log(typeof isPresent);
// console.log(typeof num);



// let student = "Caramel";
// // console.log(student);


// // student = "Nosa";
// // console.log(student);



// // let age = prompt("how old are you");
// // if (age >= 18){
// //     console.log("You are eligible to vote");
// // }else{
// //     console.log("you are not eligible to vote")
// // }

// // let colors = ["red", "blue", "yellow", "brown", "purple"];
// // colors.log(colors(2));

// // let student =  {
// //     names : 'moses',
// //     age : 25,
// //     school :'loctech',
// // }
// // console.log(student);

// // console.log(student.names)



// // let script = 22;
// // if(script=90){
// //     console.log ('grade A');
// // }else if (script=30){
// //     console.log ('grade B')
// // }else if (script=70){
// //     console.log ('grade C')
// // }else if (script.)



//     //  Create a nested conditional that checks login status and role (Admin/User).
//     // if (isloggedin){
//     //     if (role==='admin')
//     //         return "welcome admin !  full access granted.";
//     //     } else if (role=== 'user') {
//     //         return "welcome user! limited access granted.";
//     //     } else {
//     //         return "invalid role.";
//     //     }
//     // {
//     //     return "please log in first.";
//     // }

//     // // while loop
//     // let i = 1;
//     // while (i<=5){
//     //     console.log(i);
//     //     i++;
//     // }
    


//     /// = 4 loop
//     // for(let i=1; i<=1;i+){
//     //     if(i==3) continue; //skip
//     //     if(i===5) break; //stoop at loop4
//     //     console.log(1);
//     // }

//     // nested loop

//     // for (let i = 1; i <= 3; i++){
//     //     for(let j = 1; j <=2; j++){
//     //         console.log(i,j)
//     //     }
//     // }
    
//     // looping over arrays

//     // let fruits = ["apple, banana, orange, cherry"];
//     // for (let i = 0; i < fruits.length; i++){
//     //     console.log (fruits[i]);
//     // }
//     //  // looping over  objects

//     //  let school ={
//     //     names: "baze university",
//     //     location: "abuja" ,
//     //     type :"private" ,
//     //  };

//     //  for(let key in school){
//     //     console.logkey ="" + school[key];
//     //  }
// 9
//      // classwork/ Assignment

// //  Write a while loop that prints numbers from 1 to 10.
// // Write a while loop that prints all even numbers from 2 to 20.
// // Use a loop to print numbers 1–10 but skip 5 using continue.
// // Use a loop that breaks when it reaches the number 8.
// // Create a for loop that prints your name 5 times.
// // Create a for loop that prints the multiplication table of 3.
// // Create a nested loop to print a 3x3 grid of stars (*) in the console.
// //  Use nested loops to print multiplication tables from 1–5.
// // Loop through an array of 5 colors and print each one.
// // Create an array of 5 friends and print “My friend’s name is (name)” for each.
// // Create an object representing a car and loop through its properties.
// // Create an object for a user (name, email, country) and print all its details.

// // To write a while loop that prints numbers from 1 to 10
// let range = 0;
// while (range <= 10){
//     console.log(range);
//     range++;
// }
// console.log('');

// //To write a while loop that prints all even numbers from 2 to 20
// let evenNo = 2;
// while (evenNo <= 20){
//     console.log(evenNo);
//     evenNo+=2;
// }
// console.log('');

// //To use a loop to print numbers 1-10 but skip 5 using continue
// for (let a = 1; a <= 10; a++){
//     if(a === 5) continue;
//     console.log(a);
// }
// console.log('');

// //To use a loop that breaks when it reaches the number 8.
// for (b = 0; b <= 10; b++){
//     if(b === 8) break;
//     console.log(b)
// }
// console.log('');

// // To create a for loop that prints your name 5 times.
// let z = "Nosa";
// for (i = 0; i <= 4; i++){
//     console.log(z);
// }
// console.log('');

// //To create a for loop that prints the multiplication table of 3.
// for(let i = 1; i <= 12; i++){
//     for (let c = 3; c <= 3; c++){
//     console.log(i + ' x ' + c + ' = ' + i*c);
//     }
// }
// console.log('');


// //To create a nested loop to print a 3x3 grid of stars (*) in the console.
// for (let i = 0; i < 3; i++){
//     let row = "";
//     for (let j = 0; j < 3; j++){
//         row += "* ";
//     }
//     console.log(row);
// }
// console.log('');
// // To Use nested loops to print multiplication tables from 1–5.
// for(let i = 1; i <= 5; i++){
//     for(let j = 1; j <= 12; j++){
//         console.log(i + ' x ' + j + ' = ' + i*j);
//     }
//     console.log('');
// }
// //To loop through an array of 5 colors and print each one.
// let COLORS = ['Green', 'Blue', 'White', 'Black', 'Brown'];
// for(i = 0; i < COLORS.length; i++){
//     console.log(COLORS[i]);
// }
// console.log('');
// //To Create an array of 5 friends and print “My friend’s name is (name)” for each.
// let friends = ['Theo', 'Jubilee', 'Efosa', 'FyneFace', 'Felix'];
// for(i = 0; i < friends.length; i++){
//     console.log("The name of my friend is " + friends[i]);
// }
// console.log('');

// //To create an object representing a car and loop through its properties.
// let CAR = {
//     name : 'Mercerdes Benz',
//     model : 'AVTR',
//     color : 'Silver-blue',
//     price : '$3000000000.00'
// };
// for (let prop in CAR){
//     console.log(prop + ' : ' + CAR[prop]);
// }
// console.log('');

// //To create an object for a user (name, email, country) and print all its details.
// let all = {
//     name : 'Nosa',
//     email : 'egharevbanosa58@gmail.com',
//     country : 'Nigeria'
// }
// for (let details in user){
//     console.log(details + ' : ' + user[details]);
// }




// //TO WRITE A SCRIPT THAT CHECKS IS A NUMBER IS POSITIVE OF NEGATIVE
// let myNum = prompt("Enter any number");
// if (Number(myNum) > 0){
//     console.log("This number is positive");
// }else if (Number(myNum) === 0){
//     console.log("Zero is a neutral digit... it is neither positive nor negative");
// }else{
//     console.log("This number is negative");
// }

// //TO WRITE A SCRIPT TO CHECK IS SOMEONE IS OLD ENOUGH TO DRIVE
// let userAge = prompt("Enter your age");
// if (Number(userAge) >= 16){
//     console.log("You are old enough to drive");
// }else{
//     console.log("You are not old enough to drive");
// }

// //TO WRITE A PROGRAM THAT CHECKS IF A USER CAN ENTER A CLUB
// let AGE = prompt("Enter your age to check club eligibility");
// if (Number(AGE) >= 18){
//     let hasID = prompt("Do you have an ID? yes or no");
//     if (hasID === 'yes' || hasID === 'Yes'){
//         console.log("Welcome to the club");
//     }else if (hasID === 'no' || hasID === 'No'){
//         console.log("You need an ID to get into the club");
//     }else{
//         console.log("Input error");
//     }
// }else{
//     console.log("You are not old enough to be in this club");
// }

// //TO WRITE A SCRIPT THAT CHECK IF A NUMBER IS WITHIN THE RANGE OF 10-20
// let ourNum = prompt("Enter a number to check if it is within the range of 10-20");
// if (Number(ourNum) >= 10 && Number(ourNum) <= 20){
//     console.log("This number is within the range of 10-20");
// }else{
//     console.log("This number is out of range 10-20");
// }

// //TO CREATE A PROGRAM THAT CHECKS IF A STUDENT PASSES OF FAILS
// let Score = prompt("Enter your mark");
// if (Number(Score) >= 50) {
//     console.log("You passed");
// } else {
//     console.log("You failed MF");
// }

// //TO CHECK IF A TEMPERATURE IS HOT(>=30C) OR COLD(<30C)
// let temp = prompt("Enter a temperature");
// if (Number(temp) >= 30) {
//     console.log('This is too bloody hot mate');
// } else {
//     console.log("Cool");
// }

// //TO CREATE A GRADING SYSTEM
// let SCORE = prompt("Enter your score");
// if (Number(SCORE) >= 90) {
//     console.log("Grade A");
// } else if (Number(SCORE) >= 80) {
//     console.log("Grade B");
// } else if (Number(SCORE) >= 70) {
//     console.log("Grade C");
// } else if (Number(SCORE) >= 60) {
//     console.log("Grade D");
// } else if (Number(SCORE) >= 50) {
//     console.log("Grade E");
// } else {
//     console.log("Grade F");
// }

// //TO CREATE A NESTED CONDITIONAL THAT CHECKS LOG IN STATUS AND ROLES(ADMIN/USER)
// let loggedIN = prompt("Are you logged in?");

// if (loggedIN === 'yes') {
//     let isAdmin = prompt ("Are you an Admin");
//     if (isAdmin === 'no'){
//         console.log('Welcome User');
//     }else if (isAdmin === 'yes'){
//         console.log('Welcome Admin');
//     }
// } else if (loggedIN === 'no') {
//     console.log("Please log in");
// }else{
//     console.log("Input Error");
// }

// //TO WRITE A SCRIPT THAT CHECKS IS A NUMBER IS EVEN OR ODD USING TERNARY OPERATORS
// let digit = prompt("Enter a digit");
// let design = (Number(digit) % 2)? 'This is an even' : 'This is an odd number';

// //TO WRITE A SCRIPT THAT CHECKS IF A USER IS ELIGIBLE TO VOTE USING TERNARY OPERATORS
// let citizenAge = prompt("Enter age to check voting eligibility");
// let eligibilityStatus = (Number(citizenAge) >= 18)? 'You are eligible to vote' : 'You are not eligible to vote';

// //TO CREATE AN ARRAY OF FIVE FRUITS
// let Fruits = ['Apple', 'Banana', 'Citrus', 'Dragon Fruit', 'Egg plant'];
// Fruits.push('Guava', 'Kiwii');
// Fruits.pop();
// console.log(Fruits);
// console.log(Fruits[0], Fruits[3]);

// //TO CREATE AN ARRAY OF MY THREE FAVORITE MOVIES AND PRINT THEM
// let favMovie = ['The boys', 'The chosen', 'Gen V'];
// console.log(favMovie);
// console.log(favMovie.length);

// //TO CREATE AN ARRAY AND USE BOTH PUSH AND POP
// let trinity = ['The Father', 'The Son', 'The holy spirit'];
// trinity.push('Nosa');
// trinity.pop();
// console.log(trinity);

// //TO WRITE A PROGRAM THAT ADDS THREE NEW ITEMS TO AN ARRAY AND REMOVES ONE
// let array = ['item1'];
// array.push('item2', 'item3', 'item4');
// array.pop();
// console.log(array);
// array.unshift('item0');
// array.shift();
// console.log(array);

// let rainbow = ['Red', 'Yellow', 'Green', 'Indigo', 'Violet'];
// rainbow.shift();
// rainbow.shift();
// rainbow.shift();
// rainbow.unshift('Red', 'Orange', 'Yellow', 'Green', 'Blue');

// //TO CREATE AN OBJECT FOR A CAR
// let objects = [
//     car = {
//     brand : 'Toyota',
//     model : 'Helio G38',
//     year : 2023
// },
// student = {
//     Name : 'Nosa',
//     age : 16,
//     grade : 'A++'
// }
// ]
// objects[1].Name = 'Nosakhare';
// objects[1].Gender = 'male';
// console.log(objects);
// console.log(objects[0]);
// console.log('My car is ' + objects[0].brand + ' ' + objects[0].model);

// //TO CREATE AN ARRAY OF OBJECTS REPRESENTING PRODUCTS
// let products = [
//     {
//         Name : 'Redmi 15C',
//         price : '$'+1500
//     },
//     {
//         Name : 'Redmi 14C',
//         price : '$'+1200
//     }
// ]
// console.log(products[0].Name);
// // functionloop
// // function greet(){
// //     console.log('we are learning functions today')
// // }

// // greet();

// // // wwriting and invoking fuctions

// // function  addnumber(){
// //     let number = 5 + 3;
// //     console.log(sum);
// // }
// // addnumbers();

// // per ameters and argument

// function greet(namae){
//     console.log('hello  '+ name+'!');
// }
// greet('nossa');

// // return function values

// function add(a, b){
//     return a + b;
// }
// let  result  = add(5, 10);
// // console.log(result);

// // variable scope in functions


// function testscope() {
//   let globalvar = 'the outside one';
//   console.log(globalvar)
// //   console.log(localvar)
// }
// testscope() ;

// // nested fucnction expressions
// function outer(){
//     function inner(){
//         console.log('i dey inside the outer function');
//     }
// inner();
// }
// // inner();

// // arrow function
// const dance = () => console.log('we are learning function today');
// greet();

// // arrow implicit return

// // const add = (a, b) => a + b;
// console.log(add(5, 7));

// // recursive function
// function countdown(n){
//     if (n <= 0) returning
//     console.log(n);
//     countdown(n - 1);
// }
// countdown(5);


// // using method in javacript function

// let person ={
//     name: 'alice',
//     greet: function(){
//     console.log('hi,i am ' + this.name);
//     }
// };
// person.greet()
// // Create a function that prints your name and age.
// // Create a function that greets the user with “Good morning!” when called.
// // Write a function that prints the sum of 10 and 20.
// //  Write a function that subtracts two numbers and logs the result
// // Create a function that accepts a name and prints a greeting message.
// //  Create a function that accepts two numbers and prints their product.
// //  Write a function that returns the square of a number.
// //  Create a function that returns the area of a rectangle (length × width).
// // Create an example showing both global and local variables.
// //  Explain what happens if you try to access a local variable outside its function
// // Create a nested function that prints two lines — one from the outer and one from the inner function
// // Write a nested function that calculates the square of a number inside an outer function called “mathBox.”
// //  Convert a normal function to an arrow function.
// // Write an arrow function that multiplies two numbers.
// // Write an implicit arrow function that subtracts two numbers.
// //  Write an implicit arrow function that converts Celsius to Fahrenheit.
// // Write a recursive function that counts from 1 to 5.
// //  Create a recursive function that finds the factorial of a number.
// //  Create an object with a method that introduces the object (like “I am a car of brand Toyota.”).
// // Create an object called calculator with methods: add, subtract, and multiply.

// // Create a function that prints your name and age.
// function name(n, c){
//     console.log("my name is " + n +"and i am " + c +"years old");
// }
// name('nosa',16);

// // Create a function that greets the user with “Good morning!” when called.
// function greet(user){
//     console.log("good morning" + uer);
// }
// greet("nosa");

// // Write a function that prints the sum of 10 and 20.
//   function summation(d,k){
//     return d + k;
//   }
//   let answer = summation(10, 20)
//   console.log("the sum of "+ j +"and"+ 20 +"is"+ answer);

//   //  Write a function that subtracts two numbers and logs the result
//   function subtraction(){
//     let number1 = prompt("first digit");
//     let number2 = prompt("second digit");
//     let difference = number(number1) + number(number2);
//     if (number1 === '' && number2 == ''){
//         number1 = 0;
//         number2 = 0;
//     }
//     console.log("the product between" + number1 + "and" + number2 + "is" + product);
//   }
//   // Create a function that accepts a name and prints a greeting message.
//   function name(rough){
// console.log("your name is" + name );
//   }
// username("jubliee");

//  // create a function that accepts two numbers and print function subtraction(){
//    let n1 = 8;
//    let n2 = 4;
//    let difference// Create a function that prints your name and age.
// function Name(n, c){
//     console.log("My name is " + n + " and I am " + c + " years old");
// }
// Name('Nosa', 16);

// // Create a function that greets the user with “Good morning!” when called.
// function GREET(user){
//     console.log("Good morning " + user);
// }
// GREET("Nosa");

// // Write a function that prints the sum of 10 and 20.
// function sumUP(i, j){
//     return i + j;
// }
// answer = sumUP(10, 20);
// console.log(answer);
// //  Write a function that subtracts two numbers and logs the result
// function subtract(a,b){
//     return a - b;
// }
// difference = subtract(20, 10);
// console.log(difference);

// // Create a function that accepts a name and prints a greeting message.
// function userName(name){
//     console.log("Your name is " + name);
// }
// userName("Jubilee");
// //  Create a function that accepts two numbers and prints function subtraction(){
// function SUBTRACTION(){
//     let N1 = 8;
//     let N2 = 4;
//     let DIFFERENCE = Number(N1) - Number(N2);
//     if (N1 === '' && N2 === ''){
//         N1 = 0;
//         N2 = 0;
//     }
//     console.log("The difference between " + N1 + " and " + N2 + " is " + DIFFERENCE);
// }
// SUBTRACTION();
// //  Write a function that returns the square of a number.
// function square(s){
//     return s * s;
// }
// let noSquare = square(5);
// console.log(noSquare);

// //  Create a function that returns the area of a rectangle (length × width).
// function rectangleArea(length, width){
//     return length * width;
// }
// let area = rectangleArea(4, 3);
// console.log("The area of the rectangle is " + area + "cm^2");

// // Create an example showing both global and local variables.
// let globalVariable = "I am a global variable ";
// function func(){
//     let localVariable = "I am a local Variable";
//     console.log(globalVariable);
//     console.log(localVariable);
// }
// func()

// //  Explain what happens if you try to access a local variable outside its function
// console.log("If a local variable is tried to be accessed outside it's function, the console will not recognize it's defnition i.e the variable has not been defined; hence a ReferenceError.");

// // Create a nested function that prints two lines — one from the outer and one from the inner function
// function outerFunc(){
//     console.log("I am the outer function");
//     function innerFunc() {
//         console.log("I am the inner function");
//     }
//     innerFunc();
// }
// outerFunc();

// // Write a nested function that calculates the square of a number inside an outer function called “mathBox.”
// function mathBox(){
//     function squareCalc(a){
//         return a * a;
//     }
//     squareCalc();
//     let squareAns = squareCalc(10);
//     console.log(squareAns);
// }
// mathBox();

// //  Convert a normal function to an arrow function.
// function normalFunc(){
//     console.log("I am a normal function");
// }
// normalFunc();

// const arrowFunc = () => console.log("I am an arrow function");
// arrowFunc();

// // Write an arrow function that multiplies two numbers.
// const multiply = (m,n) => m * n;
// console.log(multiply(3,10));

// // Write an implicit arrow function that subtracts two numbers.
// const sub = (a,b) => a - b;
// console.log(sub(10,9));

// //  Write an implicit arrow function that converts Celsius to Fahrenheit.
// const convert = (degCelcius) => (degCelcius * (9/5)) + 32;
// console.log(convert(1) + "F");

// // Write a recursive function that counts from 1 to 5.
// function timer(numb){
//     if (numb === 6) return;
//     console.log(numb);
//     timer(numb + 1);
// }
// timer(1);

// //  Create a recursive function that finds the factorial of a number.

// //  Create an object with a method that introduces the object (like “I am a car of brand Toyota.”).
// let cars = {
//     object: 'car',
//     brand: 'Toyota',
//     boast: function(){
//         console.log("I am a " + this.object + " of brand " + this.brand)
//     }
// }
// cars.boast();

// // Create an object called calculator with methods: add, subtract, and multiply.
// let calculator = {
//     add: function(a,b){
//         return a + b;
//     },
//     subtracts: function(a,b){
//         return a - b;
//     },
//     multiplys: function(a,b){
//         return a * b;
//     }
// }
// console.log(calculator.add(5,4));
// console.log(calculator.subtracts(7,4));
// console.log(calculator.multiplys(8,4));


//  // for eash methpd
// //   const=fruits=('apple', 'bananna', 'cherry'){;
// //   fruits,for eash(function(item){
//     // console.log(item);
// //   }
  
//       // the find methodconst numbers=[3,7,10,15,29]
// // const result=numbers.find(num=>num>10);
// // console.log(result);
// // }



// // the field method{
// // const numbers=[3,7,10,15,29]
// // const result=numbers.find(num=>num>10);
// console.log(result);
// // }

// // 3. map method
// const nums=[1,2,3,4,5];
// const double=nums.map(nums => nums * 2)
// console.log(double)




//     //   the sum () and every() method
//     const scores =[45,78,86,90]
//     console.log(scores.const(scores=> scores=> 80))
//     console.log(scores.every(scores=> scores=> 45))

//     // the reduce method
//     const numbers =[10,20,10,40,50];
//     // const inital = numbers.reduce{(add,numbers) => add+
//     // numbers, 0};
//    console.log(total);

//    //the filter method
//    const marks =[12,18,29,16,30];
//    const digits = marks.filter(marks=> marks=> +10);
//    console.log(digits);

//    // defined parameters
//    function greet (name='guest'){
//     console.log('welcome'+ name);
//    }
//    greet();
//    greet('charles');

// // classwork/assignment 

// //  Create an array of 5 cities and use forEach() to print them.
// //  Use forEach() to print numbers 1–10 with “This is number X” beside each.
// //  Write an arrow function that adds two numbers.
// // Write an arrow function that returns the square of a number.
// //  Use find() to locate the first even number in an array.
// // Use find() to return the first string that contains more than 5 characters.
// //  Use map() to square each number in [2, 4, 6, 8].
// //  Use map() to convert an array of names to uppercase.
// // Use some() to check if an array of ages contains a minor (less than 18).
// //Use every() to check if all scores in [50, 60, 70, 80] are passing (≥50).
// //Use reduce() to find the product of all numbers in [2, 3, 4].
// //  Use reduce() to find the maximum number in [4, 9, 2, 11, 7].
// // Use filter() to get all even numbers from [1, 2, 3, 4, 5, 6].
// // Use filter() to get all names tha2

// // CLASSWORK/ ASSSIGNMENT
// // To create an array of 5 cities and use forEach() to print them.
// const cities = ['Port Harcourt', 'Aba', 'New York', 'Toronto', 'Mexico'];
// cities.forEach(function(item){
//     console.log(item);
// });

// // To use a forEach() to print numbers 1-10 with "This is number X" beside each
// const numList = [1,2,3,4,5,6,7,8,9,10];
// numList.forEach(function(X){
//     console.log("This is number " + X);
// });

// // To Write an arrow function that adds two numbers
// const omor = (a,b) => a + b;
// const summ = omor(5,6);
// console.log(summ);

// // To write an arrow function that returns the square of a number
// const SQUARE = (n) => n * n;
// const numSquare = SQUARE(7);
// console.log(numSquare); 

// //To use find() to locate the first even number in an array
// const intergers = [1, 28, 3, 4, 5, 6, 16];
// const evenNum = intergers.find(intergers => intergers % 2 === 0);
// console.log(evenNum);

// //To use find() to return the first string that contains more that 5 characters
// const strings = ['Efosa', 'Nosa', 'Esosa', 'Orobosa', 'Daniel', 'Emmanuella'];
// const stringLen = strings.find(strings => strings.length > 5);
// console.log(stringLen);

// //To use map() to square each number in [2, 4, 6, 8]
// const setA = [2, 4, 6, 8];
// const setB = setA.map(ele => ele * ele);
// console.log(setB);

// //To use map() to convert an array of names to uppercase
// const characters = ['butcher', 'hughie', 'reggie', 'sam', 'dean'];
// const uppCharacters = characters.map(names => names.toUpperCase());
// console.log(uppCharacters);

// //To use some() to check if an array of ages contains a minor (less than 18)
// // const user Age = [12, 15, 18, 23, 20];
// console.log(userAge.some(age => age < 18));

// //To use every() to check if all scores in [50, 60, 70, 80] are passing (>=50)
// const userScore = [50, 60, 70, 80];
// console.log(userScore.every(mark => mark >= 50));

// //To use reduce to find the product of all numbers in [2, 3, 4]
// const setC = [2, 3, 4];
// const setD = setC.reduce((acc, ele) => acc * ele, 1);
// console.log(setD);


// //To use reduce() to find the maximum number in [4, 9, 2, 11, 7]

// //To use filter() to get all even numbers from [1, 2, 3, 4, 5, 6]
// const setG = [1, 2, 3, 4, 5, 6];
// const setH = setG.filter(ele => ele % 2 === 0);
// console.log(setH);

// //To use filter to get all names that start with 'A'
// const setI = ['Alice', 'Barnabas', 'Calley', 'Ambrosia', 'allister'];
// const setJ = setI.filter(ele => ele[0] === 'A' || ele[0] === 'a');
// console.log(setJ);



// speed in function cables
const nums = [4,8,12];
console.log(Math.max(...nums));


// speed with objects
// const user =  {name:'nosa', age: 25};
// const job = {role: 'developer'};   
// const profile = {...user, ...job};
// console.log(profile);

//rest parameters

function sum(...nums){
  return nums.reduce((acc, val)=> acc + val, 0);
}
console.log(sum(1,2,3,4));

//destructuring arrays


const colors =['red', 'green','blue'];
const[first,second,third] = colors;
console.log(first,third)

//destructuring objects

const user ={name: 'moses',age:22};
const{name, age} =user;
console.log(name,age);

//destructuring parameters

function display({name,age}){
    console.log(`${name} is ${age} years old`);
}
display({name:'Julius',age:30});