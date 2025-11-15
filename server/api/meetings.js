const meetingsRouter = require("express").Router();

module.exports = meetingsRouter;

const {
  getAllFromDatabase,
  addToDatabase,
  deleteAllFromDatabase,
} = require("../db");

meetingsRouter.get("/", (req, res) => {
  res.send(getAllFromDatabase("meetings"));
});

meetingsRouter.post("/", (req, res) => {
  const receivedMeeting = addToDatabase("meetings", req.body);
  res.status(201).send(receivedMeeting);
});

meetingsRouter.delete("/", (req, res) => {
  const deleted = deleteAllFromDatabase("meetings");
  if (deleted.length > 0) {
    res.status(204);
  } else {
    res.status(500);
  }
  res.send();
});
