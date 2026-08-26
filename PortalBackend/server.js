const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config(); // loads variables from .env into process.env
connectDB(); // connect to MongoDB

const app = express();

app.use(cors()); // allow React (running on a different port) to call this API
app.use(express.json()); // parse incoming JSON request bodies

// Serve uploaded plat files statically so the frontend can display/download them
// e.g. a file saved as uploads/12345-plat.pdf becomes accessible at /uploads/12345-plat.pdf
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount our route files
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/properties', require('./routes/propertyRoutes'));

app.get('/', (req, res) => {
  res.send('Relastic API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
