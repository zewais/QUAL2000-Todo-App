const express = require("express");
const server = express();
const mongoose = require("mongoose");
const Task = require("./models/task");
const cors = require("cors");
const port = 5700;
require("dotenv").config();
const { DB_URI } = process.env;

server.use(cors());
server.use(express.json());

mongoose
  .connect(DB_URI)
  .then(() => {
    server.listen(port, () => {
      console.log(`Connected to DB\nServer listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

server.get("/tasks", async (req, res) => {
  await Task.find().then((tasks) => res.send(tasks));
});

server.post("/tasks", async (req, res) => {
  const { title, description, completed } = req.body;
  const task = new Task({ title, description, completed });
  await task.save().then((task) => res.send({ message: "Task created", task }));
});

server.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  await Task.findByIdAndUpdate(id, { title, description, completed }).then(
    () => {
      res.send({ message: "Task updated" });
    }
  );
});

server.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  await Task.findByIdAndDelete(id).then(() => {
    res.send({ message: "Task deleted" });
  });
});
