const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Unbans a user from the server.')
    .addStringOption(option =>
      option
        .setName('user_id')
        .setDescription('The ID of the user to unban')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    if (!interaction.guild.members.me.permissions.has(PermissionFlagsBits.BanMembers)) {
      return interaction.reply({ content: 'I do not have permission to unban members!', ephemeral: true });
    }

    const userId = interaction.options.getString('user_id');

    try {
      const bannedUsers = await interaction.guild.bans.fetch();
      const bannedUser = bannedUsers.find(ban => ban.user.id === userId);

      if (!bannedUser) {
        return interaction.reply({ content: 'This user is not banned!', ephemeral: true });
      }

      await interaction.guild.members.unban(userId);
      await interaction.reply(`Successfully unbanned user with ID: ${userId}`);
    } catch (error) {
      console.error(error);
      await interaction.reply({ content: 'There was an error unbanning the user!', ephemeral: true });
    }
  },
};