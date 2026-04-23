const mineflayer = require('mineflayer')
const express = require('express')
const app = express()

app.get('/', (req, res) => res.send('Bot is Online!'))
app.listen(8080)

const botArgs = {
    host: 'galaxyminigames.mcsh.io',
    username: 'Pro_StayAlive_V4', 
    version: "1.20.1",
    auth: 'offline',
    // خلي هادي false باش السيرفر ما يحسش بحركة اللاعب
    physicsEnabled: false 
}

let bot;

function createBot() {
    if (bot) bot.quit();

    bot = mineflayer.createBot(botArgs)

    bot.once('spawn', () => {
        console.log('✅ Bot joined and staying still (No Physics).');
        
        // هنا ما غانشغلوش الفيزيك وما غانصيفطو حتى أمر
        // البوت غيبقى كيبان للسيرفر بحال إلا واقف بلا حركة
    })

    bot.on('kicked', (reason) => {
        console.log('❌ Kicked for:', reason);
    })

    bot.on('end', () => {
        console.log('⚠️ Disconnected. Reconnecting in 30s...');
        setTimeout(createBot, 30000); 
    })

    bot.on('error', (err) => console.log('Error:', err));
}

createBot();
