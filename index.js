const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.cerdjzv.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // কানেকশন (অপশনাল, তবে থাকলে ভালো)
    // await client.connect();

    const db = client.db("vumiUnnoyon");
    const usersCollection = db.collection("usersPage");

   

    app.get('/usersPage/:id', async (req, res) => {
      try {
        const { id } = req.params;

        const result = await usersCollection.findOne({
          _id: new ObjectId(id)
        });

        if (!result) {
          return res.status(404).send({ message: "Data not found" });
        }

        res.send(result);
      } catch (error) {
        res.status(400).send({ message: "Invalid ID" });
      }
    });


    app.post('/usersPage', async (req, res) => {
      try {
        const data = req.body;

        const result = await usersCollection.insertOne({
          ...data,
          createdAt: new Date()
        });

        // MongoDB ObjectId
        const mongoId = result.insertedId.toString();

        

        res.send({
          success: true,
          insertedId: mongoId,
          qrId: mongoId   
        });

      } catch (error) {
        console.error(error);
        res.status(500).send({ message: "Failed to insert data" });
      }
    });



    // পিং চেক
    //await client.db("admin").command({ ping: 1 });
    //console.log("Pinged your deployment. You successfully connected to MongoDB!");

  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

// রুট রাউট
app.get('/', (req, res) => {
  res.send('Vumi-Unnoyon Server is Running...');
});

// সার্ভার লিসেন
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});