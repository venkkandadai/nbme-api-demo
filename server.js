import express from "express";
import pg from "pg";
import path from "path";
import { fileURLToPath } from "url";

const { Pool } = pg;

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

app.use(express.json());

app.post("/api/interest", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      institution,
      role,
      interests,
      source,
    } = req.body;

    if (!firstName || !lastName || !email || !institution || !role) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    const result = await pool.query(
      `
        INSERT INTO interest_submissions (
          first_name,
          last_name,
          email,
          institution,
          role,
          interests,
          source
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id, created_at
      `,
      [
        firstName.trim(),
        lastName.trim(),
        email.trim().toLowerCase(),
        institution.trim(),
        role,
        interests || [],
        source || "kiosk",
      ]
    );

    res.status(201).json({
      success: true,
      submission: result.rows[0],
    });
  } catch (error) {
    console.error("Interest submission error:", error);

    res.status(500).json({
      error: "Unable to save submission",
    });
  }
});

/* Serve the Vite production build */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});