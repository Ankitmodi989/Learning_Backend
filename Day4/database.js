const { MongoClient } = require('mongodb');

const url = "mongodb+srv://ankitmodi:Ankit123@codingadda.450yu6a.mongodb.net/";
const client = new MongoClient(url);

const dbName = 'test';

async function main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log("Connected successfully to server");
    const db = client.db(dbName);
    const collection = db.collection('user');

    // the following code example can be pasted here...

// const finalResult = collection.find({});
// const ans = await finalResult.toArray();

// let balance =0;

// for await (const doc of finalResult){
//     console.log(doc);
//     balance++;
// }
// console.log('Found document =>',ans);

// const insertResult = await collection.insertOne({name:"Ankit Modi",age : 40});
// console.log('Inserted document =>',insertResult);

// const insertResult = await collection.insertMany([{a :1},{a:2},{a:3}]);
// console.log("Inserted document =>",insertResult); 

const filteredDocs = await collection.find({ a: 3 }).toArray();
console.log('Found documents filtered by { a: 3 } =>', filteredDocs);

  return 'done.';

}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());