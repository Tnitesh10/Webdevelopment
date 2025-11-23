function sum(a,b=3){
    return a + b;
}

let arr=[1,2,3,4,5];
let newArr=[...arr];

let chars=[..."hello"];

let odd=[1,3,5,7,9];
let even=[2,4,6,8,10];
let nums=[...even, ...odd];



//spread with object

const data={
    email:"raghudwivediji@gmal.com",
    password:"ram@546",
};

const dataCopy={...data,id:123,country:"India"};

let obj1={...arr};

let obj2={..."hello"};