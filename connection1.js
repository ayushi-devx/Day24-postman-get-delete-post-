const {MongoClient}=require('mongodb');
const url='mongodb://0.0.0.0:27017/';
const client=new MongoClient(url);

async function connecttodb(){
    let con= await client.connect();
    let db=con.db('ayushifullstack');
    return db.collection('user');
}
module.exports=connecttodb;