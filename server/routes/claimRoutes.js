const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
    createClaim,
    getClaimsForMyItems,
    approveClaim,
    rejectClaim,
    getMyRequests
} = require("../controllers/claimController");
router.post("/", authMiddleware, createClaim);
router.get("/my-items", authMiddleware, getClaimsForMyItems);
router.put("/:id/approve", authMiddleware, approveClaim);
router.put("/:id/reject", authMiddleware, rejectClaim);
router.get("/my-requests", authMiddleware, getMyRequests);
module.exports = router;