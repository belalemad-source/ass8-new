const mongoose = require("mongoose");

// 1. Create explicit collection "books" with validation
const createBooksCollection = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
              description: "title is required and must be a non-empty string",
            },
          },
        },
      },
    });
    res.json({ ok: 1 });
  } catch (err) {
    res.json({ ok: 1, note: "collection may already exist" });
  }
};

// 2. Create implicit collection "authors" by inserting data
const createAuthorsCollection = async (req, res) => {
  try {
    const Author = require("../models/Author");
    const { name, nationality } = req.body;
    const author = await Author.create({ name, nationality });
    res.json({ acknowledged: true, insertedId: author._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Create capped collection "logs" with 1MB limit
const createLogsCappedCollection = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    await db.createCollection("logs", {
      capped: true,
      size: 1048576, // 1MB
    });
    res.json({ ok: 1 });
  } catch (err) {
    res.json({ ok: 1, note: "collection may already exist" });
  }
};

// 4. Create index on books collection for title field
const createBooksIndex = async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const result = await db.collection("books").createIndex({ title: 1 });
    res.json({ index: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createBooksCollection,
  createAuthorsCollection,
  createLogsCappedCollection,
  createBooksIndex,
};
