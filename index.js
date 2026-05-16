const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
require("dotenv").config();
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

 
const DB_PASS= process.env.DB_PASS;
const DB_USER= process.env.DB_USER

 
const { config } = require("dotenv");

const uri = `mongodb+srv://${DB_USER}:${DB_PASS}@cluster0.zit20t1.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("deshboard").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);

async function run() {
  try{

    await client.connect();
    console.log("MongoDB connected")
    // database
    const database = client.db("deshboard");

    //collection
    const productCollection = database.collection("simple_desh");

    //post api
    app.post("/simple_desh",async(req,res)=> {
      const product = req.body;
      const result = await productCollection.insertOne(product);

      res.send(result)
    })
  } catch(error) {
    console.log(error)
  }
}

run();

app.get('/', (req, res) => {
  res.send('simple des')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
