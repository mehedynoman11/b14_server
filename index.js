import express from 'express'
import dotenv from 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';
import cors from 'cors'


const app = express()
app.use(express.json());
app.use(cors())

const port = process.env.PORT || 5000;
const date = new Date();

const client = new MongoClient(process.env.MONGODB_URL);
export const connectToMongoDB = async () => {
    try {
        await client.connect();
        console.log("MongoDB connected successfully!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}
const connectToClient = await connectToMongoDB();
const db = connectToClient.db("b14_client");
const items = db.collection("item");
const orders = db.collection("order");

app.get('/', (req, res) => {
    res.send({ msg: `Pizza Point is running at ${date.toTimeString()}` })
})

app.post('/menu-items', async (req, res) => {
    const data = req.body;
    const result = await items.insertOne(data);
    res.send(result);
})

app.get('/menu-items', async (req, res) => {
    const result = await items.find().toArray();
    res.send(result);
})

app.get('/menu-items/:id', async (req, res) => {
    const id = req.params;
    const query = await items.findOne({_id: new ObjectId(id)});
    res.send(query);
})

app.post('/orders', async (req, res) => {
    const data = req.body;
    const result = await orders.insertOne(data);
    res.send(result);
})

app.listen(port, () => {
    console.log(`Pizza Point listening on port ${port} at ${date.toTimeString()}`)
})

export default app;