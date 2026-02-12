const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]); 
require('dotenv').config();

const express = require('express');
const cors = require('cors'); // 1. Import it
const mongoose = require('mongoose');
const documents = require('./routes/document');

const app = express();
app.use(cors());

//middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//routes
app.use('/api/documents', documents);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => { 
    console.log('✅ Connected to MongoDB Atlas Successfully!');
    
    // Start listening for requests only AFTER the DB connects
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Connection error:', error.message);
  });   


