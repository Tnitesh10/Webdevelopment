const express=require("express");
const app= express();
console.dir(app);
 
let port=8080;

app.listen(port,()=>{
    console.log(`app is Listening on port ${port}`);
});

app.get("/",(req,res)=>{
    res.send("hello ,i am root");
});

app.get("/:username",(req,res)=>{
    console.log(req.params);
    res.send("hello,i am root");
});




app.get("/apple",(req,res)=>{
    res.send("you contacted apple path");
});

app.get("/orange",(req,res)=>{
    res.send("you contacted orange path");
});

app.use((req, res) => {
  res.status(404).send("404 Page Not Found");
});


app.get("*",(req,res)=>{
    res.send("this path does not exist");
});
app.use((req,res)=>{  
    //console.log(req);
    console.log("request recieved");
    let code="<h1>Fruits</h1> <ul><li>apple</li><li>orange</li><ul> "
    res.send(code);
});