const connectToDb = require('./connection')
const express = require('express')
const app = express();
const cors = require('cors')

app.use(cors())
app.use(express.json())


app.get('/', async (req,res)=>{
        let d = await connectToDb();
        let data = await d.find({}).toArray()
        console.log(data)
        res.send(data);
})

app.get('/:mobile', async(req,res)=>{
    let data=await connectToDb();
    data=await data.find({mobile:req.params.mobile}).toArray();
    res.send(data);
});

app.delete("/:mobile",async(req,res)=>{
    console.log(req.params.mobile);
    const data=await connectToDb();
    const result =await data.deleteOne({mobile:req.params.mobile});
    res.send(result);
})
app.post('/', async (req,res)=>{
    let data = await connectToDb();
    let result = await data.insertOne(req.body);
    res.send({status:'Successfully Inserted'});
});




app.listen(1500)
