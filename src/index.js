const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/collection", require("./routes/collectionRoutes"));
app.use("/books",      require("./routes/bookRoutes"));
app.use("/logs",       require("./routes/logRoutes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
