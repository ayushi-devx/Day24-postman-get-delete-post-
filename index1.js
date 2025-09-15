const connecttodb=require('./connection1');
const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());

app.get('/',async(req,res)=>{
    let d=await connecttodb();
    let data=await d.find({}).toArray();
    console.log(data);
    res.send(data);
})
app.listen(1400);