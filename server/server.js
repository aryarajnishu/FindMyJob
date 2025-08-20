
import express from 'express'
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import { clerkWebhooks } from './controllers/webhooks.js';


// intiallize
const app = express();

// connect to data base
await connectDB();
// Middleware to handle CORS and JSON requests


// Middleware (optional)
app.use(cors());
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("API working");
});
app.post('/webhooks', clerkWebhooks);

const PORT = process.env.PORT || 5000;


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
