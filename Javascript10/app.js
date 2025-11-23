//  let btn=document.querySelector("button");
//  console.dir(btn);

// //  btn.onclick=function(){
// //     console.log("button was clicked");
// //  };

// function sayHello(){
//     alert("Hello!");
// }

// btn.onclick=sayHello;

// for many btn 

let btns=document.querySelectorAll("button");

for(btn of btns){
    // btn.onclick=sayHello;
    // btn.onmouseenter=function(){
    //     console.log("you entered a button");
    // };
    // console.dir(btn);
    btn.addEventListener("click",sayHello);
    btn.addEventListener("click",sayName);

}

function sayHello(){
    alert("Hello!");
}

function sayName(){
    alert("apna College");
}