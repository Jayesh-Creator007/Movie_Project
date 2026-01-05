const router = require("express").Router();
const { store, index, trash, update, single } = require("../controllers/taskController");

router.post('/', store);
router.get('/', index);
router.get('/:id', single);
router.put('/:id', update);
router.delete('/:id', trash);

module.exports = router;
