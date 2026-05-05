require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const TOKEN = process.env.TOKEN;
const AFK_CHANNEL_ID = process.env.AFK_CHANNEL_ID;

client.once('clientReady', () => {
  console.log(`Bot connecté: ${client.user.tag}`);
});

client.on('voiceStateUpdate', async (oldState, newState) => {
  try {
    console.log("OLD:", oldState.channelId);
    console.log("NEW:", newState.channelId);

    // دخل ل AFK
    if (newState.channelId === AFK_CHANNEL_ID) {
      await newState.member.voice.setMute(true).catch(console.error);
    }

    // خرج من AFK
    if (
      oldState.channelId === AFK_CHANNEL_ID &&
      newState.channelId &&
      newState.channelId !== AFK_CHANNEL_ID
    ) {
      await newState.member.voice.setMute(false).catch(console.error);
    }

  } catch (err) {
    console.log("Error:", err);
  }
});

client.login(TOKEN);