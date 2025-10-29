const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();

let posts = [
    { id: 1, title: 'First Post', content: 'Hello World' }
];

// Get all posts
router.get('/', (req, res) => {
    res.json(posts);
});

// Get single post (URL binding)
router.get('/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
});

// Create post (Protected)
router.post('/', auth, (req, res) => {
    const { title, content } = req.body;
    const newPost = { id: posts.length + 1, title, content };
    posts.push(newPost);
    res.status(201).json(newPost);
});


router.delete('/:id', auth, (req, res) => {
    const { id } = req.params;
    posts = posts.filter((i) => i.id !== Number(id)); 

    res.status(201).json(posts);
});

module.exports = router;
