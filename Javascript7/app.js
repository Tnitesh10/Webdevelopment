const student={
    name:"nitesh",
    age:23,
    eng:95,
    math:93,
    phy:97,
    getAvg(){
        console.log(this);
        let avg=(this.eng+this.math+this.phy)/3;
        console.log(`${this.name} got avg marks=${avg}`);
    }
}

// function getAvg(){
//     console.log(this);
// }


// try and catch element
console.log("hello");
console.log("hello");
console.log("hello");
try{
    console.log(a);
}catch{
    console.log("caught an error..a is not defined");
}

console.log("hello2");
console.log("hello2");
console.log("hello2"); 

// Arrow Function

const sum=(a,b)=>{
    console.log(a+b);
}

const cube =(n)=>{
    return n*n*n;
};

const pow=(a,b)=>{
    return a**b;
};

const mul=(a,b)=>(a*b);


console.log("Hi there!");

setTimeout(()=>{
    console.log("Apna College")
},4000);

console.log("Welcome to");