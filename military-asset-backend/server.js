const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const morgan = require("morgan");
const cors = require("cors");
const movementRoutes = require("./routes/movementRoutes");
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/purchases", require("./routes/purchaseRoutes"));

app.use("/api/assignments", require("./routes/assignmentRoutes"));
app.use("/api/transfers", require("./routes/transferRoutes"));

app.use("/api/bases", require("./routes/baseRoutes"));
app.use("/api/equipment-types", require("./routes/equipmentRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/movements", movementRoutes);
app.use("/api/users", require("./routes/userRoutes"));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

// console.log("authRoutes:", require("./routes/authRoutes"));
// console.log("purchaseRoutes:", require("./routes/purchaseRoutes"));
// console.log("assignmentRoutes:", require("./routes/assignmentRoutes"));
// console.log("transferRoutes:", require("./routes/transferRoutes"));
// console.log("baseRoutes:", require("./routes/baseRoutes"));
// console.log("equipmentRoutes:", require("./routes/equipmentRoutes"));
