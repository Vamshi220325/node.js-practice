const express=require("express");
const app=express();
const PORT=7777;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

app.use("/hello",(req,res)=>{
    res.send("Hello World");
});
app.use("/",(req,res)=>{
    res.send("Welcome to the Home Page");
});