/**
 * @module routes/api/comments
 * @description Express router for handling comment-related API endpoints.
 */

 /**
    * GET /comments
    * @function
    * @async
    * @description Retrieves all comments from the database.
    * @param {express.Request} req - Express request object.
    * @param {express.Response} res - Express response object.
    * @returns {Object[]} 200 - Array of comment objects.
    * @returns {Object} 500 - Internal server error.
    */

 /**
    * POST /comments
    * @function
    * @async
    * @description Creates a new comment in the database.
    * @param {express.Request} req - Express request object containing comment data in the body.
    * @param {express.Response} res - Express response object.
    * @returns {Object} 201 - The created comment object.
    * @returns {Object} 400 - Bad request error.
    */

 /**
    * DELETE /comments/:id
    * @function
    * @async
    * @description Deletes a comment by its ID.
    * @param {express.Request} req - Express request object containing comment ID in params.
    * @param {express.Response} res - Express response object.
    * @returns {Object} 200 - Success message.
    * @returns {Object} 404 - Comment not found error.
    * @returns {Object} 500 - Internal server error.
    */
const router = require("express").Router();
const mongoose = require("mongoose");
const Comment = mongoose.model("Comment");

module.exports = router;

// Hey GitHub Copilot, please implement the following API endpoints for comments:
router.get("/comments", async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

//For this, we can just add a new comment for the functionality we want to add
router.post("/comments", async (req, res) => {
  try {
    const newComment = new Comment(req.body);
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (error) {
    res.status(400).json({ error: "Bad request" });
  }
});

//add another endpoints to delete a comment
router.delete("/comments/:id", async (req, res) => {
    try {
        const deletedComment = await Comment.findByIdAndDelete(req.params.id);
        if (!deletedComment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        res.json({ message: "Comment deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});