import express from "express";

const app = express();

const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.json({mensaje: "Hello, World!"});
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
}) 