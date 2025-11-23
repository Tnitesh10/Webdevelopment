// let smallImages=document.getElementsByClassName("oldImg");

// for(let i=0;i<smallImages.length;i++){
//     console.dir(smallImages[i].src);
// }

//QUERY SELECTOR
console.dir(document.querySelector("h1"));

console.dir(document.querySelector("#description"));

console.dir(document.querySelectorAll("div a"));

//manipulating style( with style attribute)

let links=document.querySelectorAll(".box a");

for(let i=0;i<links.length;i++){
    links[i].style.color="yellow";
}