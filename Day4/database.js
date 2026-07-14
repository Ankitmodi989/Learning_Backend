const {MongoClient}  = require('mongodb');

const url = "xyz";
const client = new MongoClient(url);

const dbName = 'AnkitModi';

async function  main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log("Connected successfully to server");
    const db = client.db(dbName);
    const collection = db.collection('user');
     
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(()=> client.close());