const express = require("express");
const router = express.Router();
const {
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
} = require("../controllers/bookController");

// 5. Insert one book
router.post("/", insertOneBook);

// 6. Insert multiple books
router.post("/batch", insertManyBooks);

// 8. Update book year by title
router.patch("/:title", updateBookYear);

// 9. Find book by title
router.get("/title", findBookByTitle);

// 10. Find books by year range
router.get("/year", findBooksByYear);

// 11. Find books by genre
router.get("/genre", findBooksByGenre);

// 12. Skip 2, limit 3, sort by year desc
router.get("/skip-limit", skipLimitBooks);

// 13. Find books where year is integer
router.get("/year-integer", findBooksYearInteger);

// 14. Find books excluding Horror or Science Fiction
router.get("/exclude-genres", findBooksExcludeGenres);

// 15. Delete books before a year
router.delete("/before-year", deleteBooksBeforeYear);

// 16. Aggregation - filter after 2000, sort desc
router.get("/aggregate1", aggregate1);

// 17. Aggregation - books after 2000, title/author/year only
router.get("/aggregate2", aggregate2);

// 18. Aggregation - unwind genres
router.get("/aggregate3", aggregate3);

// 19. Aggregation - join books with logs
router.get("/aggregate4", aggregate4);

module.exports = router;
