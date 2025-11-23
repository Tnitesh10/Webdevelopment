function sum(...args){
    return args.reduce( (sum,el)=> sum+el);
}

let names=["tony","bruce","peter","steve"];
let[winner,runnerup,secondRunnnerup,...others]=names;

const student={
    name:"ram",
    age:15,
    class:10,
    subjects:["hindi","english","math","science"],
    username:"aman@123",
    password:"abcd",
};
let{username:user,password:secret,city="mumbai"}=student;