// // let n=5;
// // for(let i=0;i<n;i++){
// //     console.log("hello,",i);
// // }

// // console.log("bye!");

// // PROCESS IN NODE-->
// let args=process.argv;

// for(let i=2;i<args.length;i++){
//     console.log("hello to",args[i]);
// }
  
// export in files
// const math=require("./math");
// console.log(math.sum(2,2));
// console.log(math.PI);
// console.log(math.mul(5,4));


// EXPORT IN directories
// //const info=require("./Fruits");

// console.log(info);

import{sum,PI,mul} from "./math.js";
import {generate}from "random-words";

console.log(generate());

console.log(sum(1,2));
console.log(PI);
console.log(mul(5,5));