const express = require('express');

const router = express.Router();
const tasksController = require("../controllers/tasksControllers");

router.get('/',tasksController.index);
router.get('/new',tasksController.newForm);
router.get('/edit/:id',tasksController.editForm);
router.post('/new',tasksController.add);
router.get('/delete/:id',tasksController.deleteTask);
router.post('/edit/:id',tasksController.edit);

module.exports = router;