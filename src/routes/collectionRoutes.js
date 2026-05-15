const express = require("express");
const router = express.Router();
const {
  createBooksCollection,
  createAuthorsCollection,
  createLogsCappedCollection,
  createBooksIndex,
} = require("../controllers/collectionController");

// 1. Create explicit books collection with validation
router.post("/books", createBooksCollection);

// 2. Create implicit authors collection
router.post("/authors", createAuthorsCollection);

// 3. Create capped logs collection
router.post("/logs/capped", createLogsCappedCollection);

// 4. Create index on books title field
router.post("/books/index", createBooksIndex);

module.exports = router;
