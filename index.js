const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // 支持 JSON 请求体

// 临时存储留言（内存版）
let messages = [];

// 获取留言
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// 添加留言
app.post("/api/messages", (req, res) => {
  const { name, content } = req.body;
  if (!name || !content) {
    return res.status(400).json({ error: "缺少参数" });
  }

  const message = {
    name,
    content,
    time: new Date().toLocaleString(),
  };
  messages.unshift(message); // 新留言放前面
  res.json({ success: true });
});

// 启动服务
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});