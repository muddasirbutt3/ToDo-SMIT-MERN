import express from "express";
import cors from "cors";
import connection from "./config/db.js";
import "dotenv/config";
import todos from "./routes/todo.js";
const app = express();
connection();
app.use(cors())

const PORT = 3000
app.use(express.json())

app.use('/todo',todos)

app.get("/", (req, res) => {
  res.send("Hello from the other side.....");
});

app.listen(PORT, () => {
  console.log("server is running on http://localhost:3000");
});
