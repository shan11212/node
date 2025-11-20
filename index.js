const express=require('express')
const dotenv=require('dotenv').config()
const app=express()
const products=require('./data.js')

app.get('/',(req,res)=>{
    res.send('<a href="/api/products">products</a>')
})
app.get('/api/products/:productID',(req,res)=>{
    const {productID} = req.params
    console.log(req.paeams);
    const nweproducts=products.find((value)=>value.id==Number(productID))
    res.send(nweproducts)})


app.listen(process.env.PORT,()=>{
    console.log("server running");  
    
})