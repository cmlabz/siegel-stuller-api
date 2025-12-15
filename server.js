// server.js
import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;
const STULLER_API_KEY = process.env.STULLER_API_KEY;
const STULLER_API_SECRET = process.env.STULLER_API_SECRET;

app.get("/products", async (req, res) => {
  try {
    const stullerResponse = await axios.get(
      "https://api.stuller.com/products",
      {
        headers: {
          "stuller-api-key": STULLER_API_KEY,
          "stuller-api-secret": STULLER_API_SECRET,
        },
        params: {
          limit: 20
        },
      }
    );
    res.json(stullerResponse.data);
  } catch (error) {
    console.error("Stuller fetch error:", error.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
