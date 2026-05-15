const Book = require("../models/Book");
const Log = require("../models/Log");

// 5. Insert one book
const insertOneBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json({ acknowledged: true, insertedId: book._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6. Insert multiple books
const insertManyBooks = async (req, res) => {
  try {
    const books = await Book.insertMany(req.body);
    const insertedIds = {};
    books.forEach((book, i) => {
      insertedIds[i] = book._id;
    });
    res.json({ acknowledged: true, insertedIds });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8. Update book by title - change year
const updateBookYear = async (req, res) => {
  try {
    const { title } = req.params;
    const { year } = req.body;
    const result = await Book.updateOne(
      { title: title },
      { $set: { year: year } }
    );
    res.json({
      acknowledged: true,
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 9. Find book by title
const findBookByTitle = async (req, res) => {
  try {
    const { title } = req.query;
    const book = await Book.findOne({ title: title });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 10. Find books by year range
const findBooksByYear = async (req, res) => {
  try {
    const { from, to } = req.query;
    const books = await Book.find({
      year: { $gte: Number(from), $lte: Number(to) },
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 11. Find books by genre
const findBooksByGenre = async (req, res) => {
  try {
    const { genre } = req.query;
    const books = await Book.find({ genres: genre });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 12. Skip first 2, limit 3, sort by year descending
const skipLimitBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ year: -1 }).skip(2).limit(3);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 13. Find books where year is stored as integer
const findBooksYearInteger = async (req, res) => {
  try {
    const books = await Book.find({ year: { $type: "int" } });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 14. Find books excluding Horror or Science Fiction genres
const findBooksExcludeGenres = async (req, res) => {
  try {
    const books = await Book.find({
      genres: { $nin: ["Horror", "Science Fiction"] },
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 15. Delete all books published before a given year
const deleteBooksBeforeYear = async (req, res) => {
  try {
    const { year } = req.query;
    const result = await Book.deleteMany({ year: { $lt: Number(year) } });
    res.json({ acknowledged: true, deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 16. Aggregation - filter books after 2000, sort by year descending
const aggregate1 = async (req, res) => {
  try {
    const books = await Book.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } },
    ]);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 17. Aggregation - books after 2000, show only title, author, year
const aggregate2 = async (req, res) => {
  try {
    const books = await Book.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ]);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 18. Aggregation - unwind genres array into separate documents
const aggregate3 = async (req, res) => {
  try {
    const books = await Book.aggregate([
      { $unwind: "$genres" },
      { $project: { _id: 0, title: 1, genres: 1 } },
    ]);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 19. Aggregation - join books with logs collection
const aggregate4 = async (req, res) => {
  try {
    const result = await Log.aggregate([
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book_details",
        },
      },
      {
        $project: {
          _id: 0,
          action: 1,
          "book_details.title": 1,
          "book_details.author": 1,
          "book_details.year": 1,
        },
      },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  insertOneBook,
  insertManyBooks,
  updateBookYear,
  findBookByTitle,
  findBooksByYear,
  findBooksByGenre,
  skipLimitBooks,
  findBooksYearInteger,
  findBooksExcludeGenres,
  deleteBooksBeforeYear,
  aggregate1,
  aggregate2,
  aggregate3,
  aggregate4,
};
