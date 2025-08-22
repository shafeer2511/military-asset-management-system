const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {authorizeRoles} = require("../middleware/rbac");
const { getDistributionReport, getTransferReport, getAssignmentReport } = require("../controllers/reportController");

// Only ADMIN and LOGISTICS_OFFICER can view reports
router.get("/distribution", auth, authorizeRoles("ADMIN", "LOGISTICS_OFFICER"), getDistributionReport);
router.get("/transfers", auth, authorizeRoles("ADMIN", "LOGISTICS_OFFICER"), getTransferReport);
router.get("/assignments", auth, authorizeRoles("ADMIN", "LOGISTICS_OFFICER"), getAssignmentReport);

module.exports = router;
