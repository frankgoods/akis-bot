const TelegramBot = require('node-telegram-bot-api');

const token = '8552070939:AAHjaYeiLscvGLCW3RKsWjeAfCjze5MQgEE';

const bot = new TelegramBot(token, {polling: true});
const webAppUrl = 'https://127.0.0.1:3000';

bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    if(msg.text === '/start') {
        bot.sendPhoto(chatId, 
            'AgACAgIAAxkBAAEKHFxpa_vsbDbT2PMUh6IGx-7mhl2myQACvwxrG01UYEuIl19rH-5qRAEAAwIAA3gAAzgE',
            {
                reply_markup: {
                    inline_keyboard: [
                        [{text: 'Открыть Сканер', web_app: {url: webAppUrl}}]
                    ]
                }
            });
    }
});