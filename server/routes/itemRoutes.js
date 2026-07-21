const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
    createItem,
    getAllItems,
    getMyItems,
    getItemById,
    updateItem,
    deleteItem
} = require("../controllers/itemController");

router.post("/", authMiddleware, createItem);
router.get("/", getAllItems);
router.get("/my-items", authMiddleware, getMyItems);
router.get("/:id", getItemById);
router.put("/:id", authMiddleware, updateItem);
router.delete("/:id", authMiddleware, deleteItem);
module.exports = router;