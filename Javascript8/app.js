let students=[
    {
        name:"Ram",
        marks:99,

    },
    {
        name:"rajat",
        marks:92,
    },
    {
        name:"krishna",
        marks:99,
    }
];

let gpa=students.map((el)=>{
    return el.marks/10;
});
// arr.forEach((student)=>{
//     console.log(student.marks);
// })

//  filter function
// let nums=[1,2,3,4,5,7,8,9,2,10,12,11,15,19];
// let ans=nums.filter((el)=>{
//     return !(el %2==0);
// })

//RDEUCE METHOD

let nums=[1,2,3,4];
let finalVal=nums.reduce((res,el)=>res+el);
console.log(finalVal);


// findinf maximum

let arr=[1,4,2,5,6,7,8,9,2];

let result=arr.reduce((max,el)=>{
    if(el>max){
        return el;
    }else{
        return max;
    }

});

console.log(result);