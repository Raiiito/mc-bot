process.env.DEBUG = "";

const mineflayer = require("mineflayer");
const http = require("http");

let bot;

function createBot() {
  bot = mineflayer.createBot({
    host: process.env.MC_HOST || "dynamic-8.magmanode.com",
    port: parseInt(process.env.MC_PORT) || 25573,
    username: process.env.MC_USERNAME || "Raito_bot",
    version: false,
  });

  const owner = "Raiiito";
  const password = process.env.MC_PASSWORD || "matkhau";

  console.log("Bot đang khởi động...");

  bot.on("spawn", () => {
    console.log("Đã vào server");
  });

  bot.on("messagestr", (message) => {
    if (message.includes("/register")) {
      bot.chat(`/register ${password} ${password}`);
    }

    if (message.includes("/login")) {
      bot.chat(`/login ${password}`);
    }

    if (
      message.includes(owner) &&
      (message.toLowerCase().includes("request") || message.includes("đã gửi"))
    ) {
      setTimeout(() => bot.chat("/tpaccept"), 1000);
    }
  });

  bot.on("death", () => {
    setTimeout(() => bot.chat("/spawn"), 3000);
  });

  bot.on("end", () => {
    console.log("Mất kết nối, reconnect sau 5 giây...");
    setTimeout(createBot, 5000);
  });

  bot.on("error", (err) => console.log("Lỗi:", err));
}

createBot();

const PORT = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("OK");
  })
  .listen(PORT, "0.0.0.0", () => {
    console.log("HTTP server running on port " + PORT);
  });

