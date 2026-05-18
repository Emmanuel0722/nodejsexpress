import { GetPeople, GetPeopleLimit, GetAPerson, PostPerson, PutPerson, DeletePerson } from "../controllers/PeopleController.js"
import express from "express";
const router = express.Router();

// Get People
router.get("/", GetPeople);

// Get Persons
router.get("/", GetPeopleLimit);

// Get a single Person
router.get("/:id", GetAPerson);

// Post a Person
router.post("/", PostPerson);

// Put a Person
router.put("/:id", PutPerson);

router.delete("/:id", DeletePerson);

export default router;