// let jsonRes=
// `{"fact":"Approximately 1/3 of cat owners think their pats are able to read their minds.","Length":78}`;

// let validRes=JSON.parse(jsonRes);
// console.log(validRes.fact);

// let student={
//     name:"Nitesh",
//     marks:97,
// }


//OUR FIRST API REQUEST

// let url="https://catfact.ninja/fact";

// fetch(url)
// .then((res)=>{
//     return res.json();
    
// })
// .then((data)=>{
//     console.log("data1= ",data.fact);
//     return fetch(url);
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data2)=>{
//     console.log("data2 =",data2.fact);
// })
// .catch((res)=>{
//     console.log("ERROR-",err);
// });


// axios

// let btn=document.querySelector("button");

// btn.addEventListener("click",async ()=>{
//     let fact=await getFacts();
//     console.log(fact);
//     let p=document.querySelector("#result");
//     p.innerText=fact;
// });

// let url="https://catfact.ninja/fact";

// async function getFacts(){
//     try{
//         let res=await axios.get(url);
//         return res.data.fact;
//     }catch(e){
//         console.log("error-",e);
//         return "No fsct found";
//     }
// }


// DOG PICTURES API

let btn=document.querySelector("button");
let url2="https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click",async ()=>{
    let link=await getImage();

    let img=document.querySelector("#result");
    img.setAttribute("src",link);
    console.log(link);
});

async function getImage(){
    try{
        let res=await axios.get(url2);
        return res.data.message;
    } catch(e){
        console.log("error -",e);
        return"/";
    }
}