const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET ALL BOOKS + SEARCH + PAGINATION
router.get("/", async (req, res) => {
  try {
    const { author, genre, page = 1, limit = 5 } = req.query;

    let filter = {};

    if (author) {
      filter.author = { $regex: author, $options: "i" };
    }

    if (genre) {
      filter.genre = { $regex: genre, $options: "i" };
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const books = await Book.find(filter)
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber);

    const totalBooks = await Book.countDocuments(filter);

    res.status(200).json({
      totalBooks,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalBooks / limitNumber),
      books
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// GET SINGLE BOOK BY ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({
      message: "Invalid book ID"
    });
  }
});

// POST - ADD NEW BOOK
router.post("/", async (req, res) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body;

    if (!title || !author || price === undefined) {
      return res.status(400).json({
        message: "Title, Author and Price are required"
      });
    }

    const book = new Book({
      title,
      author,
      genre,
      price,
      publishedDate,
      inStock
    });

    const savedBook = await book.save();

    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// PUT - UPDATE BOOK
router.put("/:id", async (req, res) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body;

    if (!title || !author || price === undefined) {
      return res.status(400).json({
        message: "Title, Author and Price are required"
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title,
        author,
        genre,
        price,
        publishedDate,
        inStock
      },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({
      message: "Invalid book ID"
    });
  }
});

// DELETE BOOK
router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid book ID"
    });
  }
});

module.exports = router;