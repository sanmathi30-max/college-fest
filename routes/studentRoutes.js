const express = require("express");
const router = express.Router();

let students = [];

router.get("/", (req, res) => {
  res.json(students);
});

router.post("/", (req, res) => {
  students.push(req.body);
  res.json(req.body);
});

module.exports = router;