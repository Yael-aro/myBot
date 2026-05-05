const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const TOKEN = process.env.TOKEN;
const AFK_CHANNEL_ID = process.env.AFK_CHANNEL_ID;

client.on('ready', () => {
  console.log(`Bot connecté: ${client.user.tag}`);
});

client.on('voiceStateUpdate', (oldState, newState) => {
  if (newState.channelId === AFK_CHANNEL_ID) {
    newState.member.voice.setMute(true);
  }

  if (oldState.channelId === AFK_CHANNEL_ID && newState.channelId !== AFK_CHANNEL_ID) {
    newState.member.voice.setMute(false).catch(console.error);
  }
});

client.login(TOKEN);