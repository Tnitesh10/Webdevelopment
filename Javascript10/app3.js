// `this` IS EVENT LISTENER.....
// let btn=document.querySelector("button");
// let p=document.querySelector("p");
// let h1=document.querySelector("h1");
// let h3=document.querySelector("h3");

// function changeColor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor="blue";
// }

// btn.addEventListener("click",changeColor);
// p.addEventListener("click",changeColor);
// h1.addEventListener("click",changeColor);
// h3.addEventListener("click",changeColor);



// KEYBOARD EVENTS
let inp=document.querySelector("input");

inp.addEventListener("keydown",function(event){
    console.log("key was pressed");
    console.log("key= ", event.code);
    console.log("key = ",event.key);
})