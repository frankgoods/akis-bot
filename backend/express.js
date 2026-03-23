const express = require("express");
const mongoose = require("mongoose");
const telegramAuth = require("./auth.js");

const app = express();
app.use(express.json());

// Mongo connection
mongoose
  .connect("mongodb://127.0.0.1:27017/people_db")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Schema
const personSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    surname: { type: String, required: true },
    address: { type: String, required: true },
  },
  { timestamps: true }
);

// Model
const Person = mongoose.model("Person", personSchema);

// CREATE entry
app.post("/people", telegramAuth(["admin", "agent"]), async (req, res) => {
  try {
    const person = new Person(req.body);
    const savedPerson = await person.save();
    res.status(201).json(savedPerson);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET all entries
app.get("/people", telegramAuth(["admin", "agent"]), async (req, res) => {
  try {
    const people = await Person.find();
    res.json(people);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single entry by id
app.get("/people/:id", telegramAuth(["admin", "agent"]), async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    if (!person) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(person);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});