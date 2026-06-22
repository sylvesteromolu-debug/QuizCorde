require("dotenv").config();
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("quiz")
    .setDescription("Lance un quiz interactif.")
    .addStringOption(option =>
      option.setName("theme")
        .setDescription("Choisis un thème.")
        .setRequired(true)
        .addChoices(
          { name: "Culture générale", value: "culture" },
          { name: "Fonction publique", value: "fonction_publique" },
          { name: "Capitales", value: "capitales" },
          { name: "Anglais", value: "anglais" },
          { name: "Espagnol", value: "espagnol" }
        )
    ),
  new SlashCommandBuilder().setName("rank").setDescription("Affiche le classement du serveur."),
  new SlashCommandBuilder().setName("reset-score").setDescription("Réinitialise le classement.")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("Déploiement des commandes slash...");
    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );
    console.log("Commandes déployées avec succès.");
  } catch (error) {
    console.error(error);
  }
})();
