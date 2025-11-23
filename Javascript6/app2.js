const sum=function(a,b){
    return a+b;
}

let hello=function(){
    // console.log("namaste");
}


// higher order functions
 
function multipleGreet(func,count){//higher order function
     for(let i=1; i<=count;i++){
        func();
     } 
}

let greet=function(){
    console.log("hello");
}

multipleGreet(greet,5);



//higher order function with return

function oddOrEvenFactory(request){
    if(request=="odd"){
        return function(n){
            console.log(!(n%2 ==0));
        }
    }else if(request =="even"){
        return function(n){
            console.log(n%2 ==0);
        }
    } else{
        console.log("wrong request");
    }

}

let request="odd";