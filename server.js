const TelegramBot = require("node-telegram-bot-api");
const express = require("express");
const app = express();

// Environment variables
const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL = "@racundouyinshopee"; // your channel

// Init bot
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

console.log("🚀 Mellorine PDF Bot is running...");

// Handle /start BOOKID
bot.onText(/^\/start(?:\s+(.+))?$/, async (msg, match) => {
    const chatId = msg.chat.id;
    const bookId = match[1]; // This is the Google Drive file ID

    if (!bookId) {
        return bot.sendMessage(chatId, "Hello! Send /start <BOOKID> to request a PDF.");
    }

    // Check if user is a channel member
    try {
        const member = await bot.getChatMember(CHANNEL, chatId);

        if (
            member.status === "member" ||
            member.status === "administrator" ||
            member.status === "creator"
        ) {
            // User is subscribed → send PDF link
            const driveLink = `https://drive.google.com/uc?export=download&id=${bookId}`;

            await bot.sendMessage(
                chatId,
                `✨ Your requested PDF is ready:\n\n📕 Download:\n${driveLink}\n\nThank you for supporting Mellorine's Library 🌸`
            );
        } else {
            // User not subscribed
            await bot.sendMessage(
                chatId,
                `Please join our Telegram channel first to unlock the PDF 🌸:\nhttps://t.me/racundouyinshopee`
            );
        }
    } catch (err) {
        console.error(err);
        bot.sendMessage(chatId, "Error checking membership. Please try again later.");
    }
});

// Required for Railway hosting
app.get("/", (req, res) => res.send("Mellorine PDF Bot Running"));
app.listen(process.env.PORT || 3000);
