// h1=document.querySelector("h1");

// function changeColor(color,delay,nextColorChange){
//     setTimeout(()=>{
//         h1.style.color=color;
//         if(nextColorChange) nextColorChange();
//     },delay);
// }

// changeColor("red",1000,()=>{
//     changeColor("orange",1000,()=>{
//         changeColor("green",1000,()=>{
//             changeColor("yellow",1000,()=>{
//                 changeColor("blue",1000);
//             });
//         });
//     });
// });


// SETTING UP FOR PROMISES LECTURE6


// function savetoDb(data,success,failure){
//     let internetSpeed=Math.floor(Math.random()*10)+1;
//     if(internetSpeed >4){
//         success();
//     }else{
//         failure();
//     }
// }

// savetoDb(
//     "apna college",
//     ()=>{
//         console.log("success: your data was saved");
//         savetoDb(
//             "hello world",
//             ()=>{
//                 console.log("success2:data2 saved");
//                 savetoDb(
//                     "nitesh",
//                     ()=>{
//                         console.log("successful3:data3 saved");
//                     },
//                     ()=>{
//                         console.log("failure3:weak connection");
//                     }
//                 );
//             },
//             ()=>{
//                 console.log("failure2:weak connection");
//             }
//         );
//     },
//     ()=>{
//         console.log("failure:weak connection,data not saved");
//     }
// );



//Refactoring with promises

function savetoDb(data){
    return new Promise((resolve,reject)=>{
        let internetSpeed=Math.floor(Math.random()*10)+1;
        if(internetSpeed>4){
            resolve("success:data was saved");
        }else{
            reject("failure:weak connection");
        }
    });
}


savetoDb("Jai ma saraswati")
.then((result)=>{
    console.log("data was saved");
    console.log("result of promise:",result);
    return savetoDb("helloworld");
})
.then((result)=>{
    console.log("data2 saved");
        console.log("result of promise:",result);
    return savetoDb("Jai shree ram");
})
.then((result)=>{
    console.log("data3 saved");
        console.log("result of promise:",result);
})
.catch(()=>{
    console.log("promise was rejected")
});

