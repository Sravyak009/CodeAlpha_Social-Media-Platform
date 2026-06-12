require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
//mongoose.connect(process.env.MONGO_URI)
//.then(() => console.log("MongoDB Connected"))
//.catch(err => console.log(err));

let users = [];
let posts = [];

// Register User
app.post("/register", (req, res) => {
    const { username, email, password } = req.body;

    users.push({
        username,
        email,
        password
    });

    res.json({
        message: "User registered successfully"
    });
});
// Create Post
app.post("/posts", (req, res) => {
    const { username, content } = req.body;

    posts.push({
        username,
        content
    });

    res.json({
        message: "Post created successfully"
    });
});
// Get All Posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// Get All Users
app.get("/users", (req, res) => {
    res.json(users);
});
// Like Post
app.post("/posts/:index/like", (req, res) => {
    const index = req.params.index;

    if (posts[index]) {
        posts[index].likes = (posts[index].likes || 0) + 1;

        res.json({
            message: "Post liked"
        });
    } else {
        res.status(404).json({
            message: "Post not found"
        });
    }
});
// Comment on Post
app.post("/posts/:index/comment", (req, res) => {
    const index = req.params.index;
    const { comment } = req.body;

    if (posts[index]) {
        if (!posts[index].comments) {
            posts[index].comments = [];
        }

        posts[index].comments.push(comment);

        res.json({
            message: "Comment added"
        });
    } else {
        res.status(404).json({
            message: "Post not found"
        });
    }
});
// Follow User
app.post("/follow", (req, res) => {
    const { follower, following } = req.body;

    res.json({
        message: `${follower} is now following ${following}`
    });
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
// Login User
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        res.json({
            message: "Login successful"
        });
    } else {
        res.status(401).json({
            message: "Invalid email or password"
        });
    }
});