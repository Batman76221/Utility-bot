const { SlashCommandBuilder, AutoModerationActionExecution} = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
     .setName('ping')
     .setDescription('replys bot MS'),
     async execute(interaction) {
     await interaction.reply('pong')
    },
  }