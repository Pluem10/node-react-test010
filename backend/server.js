import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API ทดสอบ หน้าแรก
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend API!" });
});

// API เครื่องคิดเลข
app.post("/api/calc", (req, res) => {
  const { num1, num2, operator } = req.body;

  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return res.status(400).json({ error: "num1 และ num2 ต้องเป็นตัวเลข" });
  }

  let result;
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "Error: divide by zero";
      break;
    default:
      return res.status(400).json({ error: "Invalid operator" });
  }

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
