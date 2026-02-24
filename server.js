const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/socialDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const postRoutes = require("./routes/postRoutes");
app.use("/api/posts", postRoutes);

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});