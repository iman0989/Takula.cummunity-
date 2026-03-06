 console.log('here Are the results');
 console.log('===============================================');
 //Assigmen 1
 //loops
 
 //for loop
 
 function loop(){
    for(let i=0; i<6; i++){
        console.log('loop'+i);
    }
    }
    
    // //while loop
    function work(){
        let number = 1; 
    
    while (number <= 5) { 
        console.log(number);
        number++; 
    }
       
    }
    
    //do while loop
    function home(){
        let i = 1;
    
    do {
        console.log("Number: " + i);
        i++;
    } while (i <= 5);
    
    }
      
    //break loop
    
    function nams(){
        const names=['john','iman','hafsa','amuu']
        for(let i=0; i<names.length; i++){
            console.log(names[i]);
            if(i===0) break;
        }
    }
    
    
    
    //continue loop
    function kuli(){
        const names=['john','iman','hafsa','amuu']
        for(let i=0; i<names.length; i++){
            console.log(names[i]);
            if(i===names) continue;
        }
    
    }
    //selection
    
    //if statement
     16
    function ifsta(){
        let age=18;
        if(age<=18){
            console.log('you are under age');
        }
    }
    
    
    //if-else statement
    
    function shaqo(){
        let age=20;
            if(age>=18){
            console.log('you are Adult');
            }
       else{
        console.log('you are Under age');
       }
        
    
    }
    
    //nested if
    
    function nested(){
    let score = 85;
    
    if (score >= 90) {
        console.log("Grade: A");
    } else if (score >= 80) {
        console.log("Grade: B");
    } else if (score >= 70) {
        console.log("Grade: C");
    } else {
        console.log("Grade: D");
    }
    }
    
    
    //switch statement
    function sawitchs(){
        let day = 5;
    
        switch (day) {
            case 1:
                console.log("sabti");
                break;
            case 2:
                console.log("axad");
                break;
            case 3:
                console.log("isniin");
                break;
            case 4:
                console.log("talaado");
                break;
            case 5:
                console.log("arbaco");
                break;
            default:
                console.log("malmaha fasaxa");
        }
    }
    
    
    //ternary op
    
    function terb(){
        let age = 20;
    
    let underage = (age >= 70) ? "You are under age" : "you are not under age";
    console.log(underage );
    }
    //Assigment 2
// Q1: Display ID, Name, or Both
function displayIDOrName() {
    var  id = document.getElementById("inputId").value;
     var name = document.getElementById("inputName").value;
     var output = "";
   
     if (id && name) {
       output = "ID: " + id + ", Name: " + name;
     } else if (id) {
       output="ID:"+id;
    //    output="plz enter the name first";
       //  output = "plz enter the name ";
     } else if (name) {
       output = "Name: " + name;
     } else {
       output = "Please enter at least one value to get the info.";
     }
   
     document.getElementById("outputQ1").textContent = output;
   }
   
     // Q2: Display Vowels and Consonants
     function displayVowelsAndConsonants() {
       var name = document.getElementById("inputName2").value;
       if (!name) {
         document.getElementById("outputQ2").textContent = "Please enter a name.";
         return;
       }
   
       var vowels = name.split("").filter(function (char) {
         return "aeiouAEIOU".indexOf(char) !== -1;
       });
       var consonants = name.split("").filter(function (char) {
         return vowels.indexOf(char) === -1 && /[a-zA-Z]/.test(char);
       });
   
       var output = "Vowels: " + vowels.join(", ") + " (Total: " + vowels.length + ")<br>" +
                    "Consonants: " + consonants.join(", ") + " (Total: " + consonants.length + ")";
       document.getElementById("outputQ2").innerHTML = output;
     }
   
   
   
    //chapter 1 examples

    //example 1
    function imma (){

    console.log('hello world');
    }
    
    //chapter 2 exmples
        //exmple1
    function wos(){
    let result = 5 + 3;  
    console.log(result) 
    }

    //example 2
function buy(){
    let isEqual = 2 === 3; 
    console.log(isEqual)
}

   //example 3

   function pos() {

    let count = 10;
    count += 5;  
    console.log(count)
   }
//example 4
function ul(){

    let num = 10;
    let strNum = "5";
    console.log(num > strNum); 
    
}
//example 5
// Global variable
function nhj(){
    var globalVar = "I am a global variable";

    function showGlobalVar() {
        console.log(globalVar); 
    }
    
    showGlobalVar(); 
}

//example 6
function funs(){
    function add(a,b){
        var result = a+b;
        return result;
    }
}
//example 7
function tell(){
    const sayhello =() => "hello world"
    console.log (sayhello())
    
}
//example 8
function exp8(){
    const doublenumber = (number) => {
        return number * 2;

    }
    console.log(doublenumber(3));
}
//example 9
function iwm(){
    const add=(a,b) => a+b;
    console.log(add(5,6));
    
}


//chapter 3
//example 1
function power(){

    let a=5;
    let b=8;
     let temp= a;
     a=b;
     b=temp;

     console.log("after swaping:a="+a+",b="+b);
}
//example 2

function kil(){
     
    let age=18;
    if (age>=18) {
        console.log('you are an adult');
    }
}
//example 3
function suufka(){
    let age=20;
    if (age>=18) {
        console.log('you are an adult');
    }
    else{
        console.log('you are not adult');
    }
}
//example 4
function fun(){

    let grade=90;
    if (grade>=90){
        console.log('A+');
    }
    else if(grade>=80){
        console.log('B+')
    }
    else if(grade>=70){
        console.log('B-')
    }
    else if(grade>=65){
        console.log('C+')
    }

    else{
        console.log('c')
    }
}
//example 5
function couse(){
    let day = 'saturday';
    switch (day){
        case "saturday":
            console.log('its first day of week');
            break ;
            case "wensday":
            console.log('its fourth day of week');
           
            break;
            default:
            console.log('its another day')


    }


}
//example 6
function exm(){
    for (let i=1; i<=5; i++){
        console.log(i);
    }

}
//example 7
function ems(){
    let i=1;
    while (i<=10){
        console.log(i);
        i++
        if(i===6) {
            break;
        }
    }


}
//example 8

function okp(){
    let i=1;
    do{
        console.log(i);
        i++
    }
    while (i<=10); 

}
//example 9
function mls(){
    let i=1;
    while (i<=10){
        console.log(i);
        i++
        if(i===6) {
            break;
        }
    }


}
//example 10
function mrs(){
    let i=1;
    while (i<=10){
       
        i++
        if(i===6) {
            continue;
        }
        console.log(i);
    }


}
//example 11
function lock(){
    for(let i=0; i<5; i++ ){
        for(let j=0; j<5; j++ ){
            console.log(`(${i},${j})`);

        }
    }
}
//chapter 4 
 //example 1
 function jik(){
    const rows = 10; 
const cols = 10; 

for (let i = 1; i <= rows; i++) {
    let rowOutput = '';
    for (let j = 1; j <= cols; j++) {
        rowOutput += (i * j) + '\t';
    }
    console.log(rowOutput); 
}

 }
 //example 2
 function mkj(){
    function greet(name) {
        console.log(`Hello, ${name}! Welcome!`);
    }
    
    greet("Mohamed");
 }
 //example 3
 function yuk(){
    function add(a, b) {
        return a + b;
    }
    
    // Example usage:
    const result = add(5, 3);
    console.log(`The sum is: ${result}`); 
    
 }
 //chapter 5
                         //Arrays
    //example 1

    //Array literal
function cabdio(){
    const nami=["Amjed","mohamed","Axmed"];
    console.log(nami);
}
// Arrays constructor
    //example2
    function hadi(){
        const ima=["haadi","adam","ali"];
        console.log(ima);
    }
    //empty Array
    //example 3
    function funsl(){
        const myArray=[];
        myArray[0]="first";
        myArray[1]="last";
        console.log(myArray);
    }
    //Array.form()
    //example 4
    function ion(){
        const arrayfromstr=Array.from("hello");
        console.log(arrayfromstr);
    }
    //Array intializer
    //example5
function filter(){
    const newarray=new Array(3);
    console.log(newarray);
}
    //Array Initializer
    //example 6
    function offs(){
        const sourcearray=[1,2,3];
        console.log(sourcearray);
    }
//Array.of
//example 7
function yul(){
    const myArray= Array.of(1,2,3);
    console.log(myArray);
}
//push method
//example 8
function cs(){
    const fruits=["apple","banana"]
    fruits.push("mango");
    console.log(fruits);
}
//unshift method
//example 9
function sc(){
    const fruits=["banana","mango"]
    fruits.unshift("apple");
    console.log(fruits);
}
//updating element
//example 10
function dela(){
    const fruits=["apple","banana","cherry"];
    fruits[1]="mango";
    console.log(fruits)

}
//pop method
//example 11
function popp(){
    const fruits=["apple","banana","cherry"];
    fruits.pop();
    console.log(fruits);
}
//shift method
//example 12
function pip(){
    const fruits=["apple","banana","cherry"];
    fruits.shift();
    console.log(fruits);
}
//splice method
//example 13
function thirt(){
    const fruits=["apple","banana","mango","tomato"];
    fruits.splice(1,2);
    console.log(fruits);
}
//removing element
//example 14
function yuw(){
    const fruits=["apple","banana","mango"];
    const removedfruit=fruits.pop();
    console.log(removedfruit);
    console.log(fruits);
}
//for loop
//example 15
function fur(){
    const fruits=["apple","banana","mango"];
    for(let i=0; i<fruits.length; i++){
        console.log(fruits);
    }
}
//map method
//example 16
function logo(){
    const numbers=[1,2,3];
    const squarednumbers=numbers.map((num)=>num*num);
    console.log(squarednumbers);
}
//matrix
//example 17
function immu(){
    const matrix=[
        [1,2,3],
        [4,5,6],
        [7,8,9],
    ];
    console.log(matrix);
}
//example 18
function mmu(){
    const matrix=[
        [1,2,3],
        [4,5,6],
        [7,8,9],
    ];
    const element =matrix[1][2];
    console.log(matrix)
}
//objects
            //object literal
//example1
function loy(){
const persoon={
    firstname:"iman",
    lastname:"Adam",
    age:20,
    
}
console.log(persoon);
}
//Constructor Functions 
  //example 2
function imon(){
    function pers(firstname,lastname,age){
        this.firstname=firstname;
        this.lastname=lastname;
        this.age=age;
    }
    const person=new pers("iman","adam",19);
    console.log(person)
}
//class syntax
//example 3
function ils(){
    class pols{
        constructor(firstname,lastname,age){
            this.firstname=firstname;
            this.lastname=lastname;
            this.age=age;
        }
    }
    const person=new pols("iman","adam",20);
    console.log( person);
}
//method in objects
//example 4
function hyr(){
    const person = {
         name: 'iman',
         educ_level: 'Bachelor',
         gra_status: 'Active'
        }
       for(let index in person){
      console.log(`${index}: ${person[index]}`)
        }

}
//JSON
//example 5
function know(){
    const test={
        "name":"iman",
        "age":20,
        "city":"moqdisho"
    }
    console.log(test);
}
//nesting
//example 6
function guyd(){
    const test={
    "person":{
     "name":"iman adam",
     "age":20
    }
    }
    console.log(test);
}
//parse
//example 7
function speek(){
    const jsonstring=`{"name":"iman adan","age":21}`;
    const JSONobject= JSON.parse(jsonstring);

    console.log(JSONobject.name);
}
//stringify
//example 8
function mamii(){
    const person=`{"name":"iman adan","age":21}`;
    const jsonstring =JSON.stringify(person);
    console.log(jsonstring);
}
 //lap 
 //lap 1
 function nows(){
    console.log(`Ali\nJamac\nAli`);

 }
//lap 2
function hi(){
    const currentHour = new Date().getHours();
    const currentMinute = new Date().getMinutes();
    
    switch (true) {
        case (currentHour < 5):
            console.log("It's before 5:00 AM.");
            break;
        case (currentHour === 5 && currentMinute === 0):
            console.log("It's 5:00 AM.");
            break;
        case (currentHour < 12):
            console.log(`It's ${currentHour}:${currentMinute < 10 ? '0' + currentMinute : currentMinute} AM.`);
            break;
        case (currentHour === 12):
            console.log(`It's 12:${currentMinute < 10 ? '0' + currentMinute : currentMinute} PM.`);
            break;
        default:
            console.log(`It's ${currentHour - 12}:${currentMinute < 10 ? '0' + currentMinute : currentMinute} PM.`);
    }
    

 }
 //lap 3
 function iwrn(){
    function calculator(num1, num2, operation) {
        switch (operation) {
            case 'add':
                return num1 + num2;
            case 'subtract':
                return num1 - num2;
            case 'multiply':
                return num1 * num2;
            case 'divide':
                return num2 !== 0 ? num1 / num2 : 'Cannot divide by zero';
            default:
                return 'Invalid operation';
        }
    }
    console.log(calculator(10, 5, 'add'));      
    console.log(calculator(10, 5, 'subtract'));  
    console.log(calculator(10, 5, 'multiply'));  
    console.log(calculator(10, 5, 'divide'));   
 }
 //chapter 6
 //example 1
 //selection element by id
 let contentElement = document.getElementById("content");
//  contentElement.style.background ="blue";
//  contentElement.style.color="white";
 //example 2
 let boxElement = document.getElementsByClassName("box");
 for (let i=0;  i<boxElement.length; i++){
    boxElement[i].style.border="3px dashed black";
 }
 let paraElement=document.getElementsByTagName("p")
 for(i=0; i<paraElement.length; i++){
    paraElement[i].style.fontFamily="italic";
    paraElement[i].style.margin="10px";
 }
 let firstpara=document.querySelector("P")
 let firstbox =document.querySelector("box")
 //exmple 3
 let element =document.getElementbyid="mylink";
    element.style.textdecoration="none";
//example 4
let pragraph =document.getElementbyid("paragraph");
pragraph.innertext="setting p tag text using inner.text properties"
pragraph.innercontent="setting p tag text using inner.content properties"

// //chapter 7
// const imans=document.getElementbyid("mybutton");
// imans.addEventlistener("click",myfunction);
// function myfunction(){
//     alert("button clicked");
// }
//
//example 2
function  my(){
    alert ("buttonclicked");
}

// function ruu(){
//     console.log(40+10)
// }