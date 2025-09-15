const {MongoClient} = require('mongodb')

const url = "mongodb://0.0.0.0:27017/"

const client = new MongoClient(url);

async function connectToDb()
{
    let conn = await client.connect();
    let db = conn.db("ayushifullstack");
    return db.collection("user");
}


module.exports = connectToDb;