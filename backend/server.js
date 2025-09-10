const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// MongoDB connection string
const MONGODB_URI = 'mongodb+srv://development:X3TcC8tKnI5JINuR@betalive.9sakb.gcp.mongodb.net/database';

// Middleware
app.use(cors());
app.use(express.json());

let db;

// Connect to MongoDB
MongoClient.connect(MONGODB_URI)
  .then(client => {
    console.log('Connected to MongoDB');
    db = client.db('database');
  })
  .catch(error => console.error('MongoDB connection error:', error));

// Task 1: GET endpoint to fetch configuration by ID
app.get('/api/configurations/:id', async (req, res) => {
  try {
    const configId = req.params.id;
    
    // Try to find the configuration in the database
    const configuration = await db.collection('configurations').findOne({ _id: configId });
    
    if (configuration && configuration.data) {
      res.json(configuration.data);
    } else {
      // Return sample 2D array if not found in database
      const sampleData = [
        ['sym1', 'sym2', 'sym3'],
        ['sym4', 'sym6', 'sym8'],
        ['sym5', 'sym1', 'sym0']
      ];
      res.json(sampleData);
    }
  } catch (error) {
    console.error('Error fetching configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Task 2: PUT endpoint to update remark
app.put('/api/configurations/:id', async (req, res) => {
  try {
    const configId = req.params.id;
    const { remark } = req.body;
    
    if (!remark) {
      return res.status(400).json({ error: 'Remark is required' });
    }
    
    // Update or insert the configuration with the new remark
    const result = await db.collection('configurations').updateOne(
      { _id: configId },
      { 
        $set: { 
          remark: remark,
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );
    
    res.json({ message: 'success' });
  } catch (error) {
    console.error('Error updating configuration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
