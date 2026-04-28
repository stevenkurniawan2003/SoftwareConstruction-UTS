require('dotenv').config(); 

const express = require('express');
const app = express();

const productRoutes = require('./routes/productRoutes');

app.use(express.json());

// prefix API
app.use('/api', productRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});