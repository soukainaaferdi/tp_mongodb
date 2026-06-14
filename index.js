const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function connectDB() {
    await client.connect();

    global.db = client.db('tp_mongodb');
    global.ObjectId = ObjectId;

    console.log('MongoDB connecté');

    app.use('/api/products', require('./routes/products'));
    app.use('/api/users', require('./routes/users'));
    app.use('/api/orders', require('./routes/orders'));

    app.listen(3000, () => {
        console.log('Serveur démarré sur le port 3000');
    });
}

connectDB();