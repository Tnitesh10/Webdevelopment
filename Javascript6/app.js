function hello(){
    console.log("hello");
}

function printName(){
    console.log("Jai ma saraswati");
    console.log("Jai shree Ram");
    console.log("om namah shivaay");
}

// printName()--- function calling by function name like we use the function printName the we call the fuction name 

function printNum(){
    for(let i=1;i<=5;i++){
        console.log(i);
    }
}

//printNum() function calling and the function name is printNum()

function isAdult(){
    let age=10;
    if(age>=18){
        console.log("adult");
    }else{
        console.log("not adult");
    }
}


//  isAdult();

//practice question 1 print poem

function printPoem(){
    console.log("Tum hi tum ho bs ");
    console.log("ye bajue aasam aur puri jahan");
    console.log("na chain na sukh na hai kuch yha");
}

//printPoem();

// practice question 2

function rollDice(){
    let rand=Math.floor(Math.random()*6)+1;
    console.log(rand);
}

//rollDice();

// function with arguments

function printInfo(name,age){
    console.log(`${name}'s age is ${age}.`);

}

// printInfo("nitesh",21);
// printInfo("ram",20);



// return keyword

function isAdult(age){
    if(age>=18){
        return "adult";
    }else{
        return "not adult";
    }
}


// function scope
let sum=54;// global scope
function calcSum(a,b){
    let sum=a+b;// Function scope
    console.log(sum);
}

calcSum(1,2);
console.log(sum);

// block scope

let age=25;
if(age >=18){
    let str="adult";
    //console.log(str);
}


// Lexical scope
function outerFunc(){
    let x=5;
    let y=6;
    function innerFunc(){
        console.log(x);
        console.log(y);
    }
    innerFunc();
}