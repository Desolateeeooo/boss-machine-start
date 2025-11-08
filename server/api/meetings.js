const meetingsRouter = require("express").Router();

module.exports = meetingsRouter;

const {
  getAllFromDatabase,
  addToDatabase,
  deleteAllFromDatabase,
} = require("../db");

meetingsRouter.get("/", (req, res, next) => {
  res.send(getAllFromDatabase("meetings"));
});

meetingsRouter.post("/", (req, res, next) => {
  const receivedMeeting = addToDatabase("meetings", req.body);
  res.status(201).send(receivedMeeting);
});

meetingsRouter.delete("/", (req, res, next) => {
  const deleted = deleteAllFromDatabase("meetings");
  if (deleted.length > 0) {
    res.status(204);
  } else {
    res.status(500);
  }
  res.send();
});
