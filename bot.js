process.env.DEBUG = "";

const mineflayer = require("mineflayer");
const readline = require("readline");

let bot; // 🔥 để global

function createBot() {
  bot = mineflayer.createBot({
    host: "wood.pikamc.vn",
    port: 25220,
    username: "Raito_bot",
    version: false, // ❗ dùng false an toàn hơn 1.21.11
  });

  const owner = "Raiiito";
  const password = "matkhau";

  console.log("Bot đang khởi động...");

  bot.on("spawn", () => {
    console.log("Đã vào server");
  });

  bot.on("messagestr", (message) => {
    // Register
    if (message.includes("/register")) {
      bot.chat(`/register ${password} ${password}`);
    }

    // Login
    if (message.includes("/login")) {
      bot.chat(`/login ${password}`);
    }

    // Accept TPA
    if (
      message.includes(owner) &&
      (message.toLowerCase().includes("request") || message.includes("đã gửi"))
    ) {
      setTimeout(() => {
        bot.chat("/tpaccept");
      }, 1000);
    }
  });

  // Respawn
  bot.on("death", () => {
    setTimeout(() => {
      bot.chat("/spawn");
    }, 3000);
  });

  // Reconnect
  bot.on("end", () => {
    console.log("Mất kết nối, reconnect sau 5 giây...");
    setTimeout(createBot, 5000);
  });

  bot.on("error", (err) => console.log("Lỗi:", err));
}

createBot();

// ===== CONSOLE CHỈ TẠO 1 LẦN =====
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.on("line", async (input) => {
  if (!bot) return;

  if (input.startsWith("/")) {
    bot.chat(input);
    return;
  }

  if (input === "setspawn") {
    const bed = bot.findBlock({
      matching: (block) => block.name.includes("bed"),
      maxDistance: 6,
    });

    if (!bed) {
      console.log("Không tìm thấy giường");
      return;
    }

    try {
      await bot.sleep(bed);
      console.log("Đã set spawn");
      bot.wake();
    } catch {
      console.log("Không thể ngủ");
    }
  }

  if (input === "quit") {
    process.exit();
  }
});
