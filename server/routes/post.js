
const express = require('express');
const Post = require('../models/post');
const router = express.Router();

// READ - Get a post by its ID
router.get('/getPostById/:postId', async (req, res) => {
    try {
        const post = await Post.getPostById(req.params.postId);

        if (!post) {
            return res.status(404).send({
                message: "Post not found!"
            });
        }

        res.status(200).send(post);
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
});

// CREATE - Add a new post
router.post('/createPost', async (req, res) => {
    try {
        const post = await Post.createPost(req.body);
        res.status(201).send(post);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;
