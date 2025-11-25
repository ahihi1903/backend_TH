const mongoose = require("mongoose");
const express = require("express");
const todoRoute = require("./routes/todoRoute");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use("/todo", todoRoute);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Kết nối MongoDB local thành công"))
  .catch((err) => console.error("❌ Lỗi kết nối:", err));

app.listen(process.env.PORT, () =>
  console.log(`Server chạy tại http://localhost:${process.env.PORT}`)
);
