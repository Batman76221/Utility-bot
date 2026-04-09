const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('server')
    .setDescription('Provides information about the server.'),
  async execute(interaction) {
    const guild = interaction.guild;
    await interaction.reply(
      `Server Name: ${guild.name}\n` +
      `Total Members: ${guild.memberCount}\n` +
      `Created On: ${guild.createdAt.toDateString()}`
    );
  },
};