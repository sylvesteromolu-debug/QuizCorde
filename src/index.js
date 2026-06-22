const http = require("http");

const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200);
  res.end("QuizCorde is alive");
}).listen(PORT, () => {
  console.log(`Web server running on port ${PORT}`);
});
require("dotenv").config();
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events
} = require("discord.js");

const { QUIZZES } = require("./questions");
const glados = require("./glados");
const { addScore, getRanking, resetScores } = require("./score");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const activeGames = new Map();

function buildQuestionEmbed(game) {
  const q = game.questions[game.index];
  return new EmbedBuilder()
    .setTitle(`Question ${game.index + 1}/${game.questions.length}`)
    .setDescription(`**${q.q}**`)
    .addFields(
      { name: "Thème", value: game.theme, inline: true },
      { name: "Score", value: `${game.score}`, inline: true }
    )
    .setColor(0x38bdf8);
}

function buildButtons(game) {
  const q = game.questions[game.index];
  const row = new ActionRowBuilder();

  q.a.forEach((answer, i) => {
    row.addComponents(
      new ButtonBuilder()
        .setCustomId(`answer_${i}`)
        .setLabel(`${["A", "B", "C", "D"][i]} - ${answer}`.slice(0, 80))
        .setStyle(ButtonStyle.Primary)
    );
  });

  return [row];
}

function shuffle(arr) {
  return arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

client.once(Events.ClientReady, readyClient => {
  console.log(`Connecté en tant que ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "quiz") {
      const theme = interaction.options.getString("theme");
      const questions = shuffle([...QUIZZES[theme]]);
      const game = {
        userId: interaction.user.id,
        username: interaction.user.username,
        theme,
        questions,
        index: 0,
        score: 0
      };

      activeGames.set(interaction.user.id, game);

      await interaction.reply({
        content: `🧪 ${glados.start()}`,
        embeds: [buildQuestionEmbed(game)],
        components: buildButtons(game)
      });
    }

    if (interaction.commandName === "rank") {
      const ranking = getRanking().slice(0, 10);
      if (ranking.length === 0) {
        await interaction.reply("Aucun score enregistré. C’est presque reposant.");
        return;
      }

      const text = ranking
        .map((u, i) => `**${i + 1}.** ${u.username} — **${u.points} pts** (${u.games} parties)`)
        .join("\n");

      const embed = new EmbedBuilder()
        .setTitle("🏆 Classement du serveur")
        .setDescription(text)
        .setColor(0xf59e0b);

      await interaction.reply({ embeds: [embed] });
    }

    if (interaction.commandName === "reset-score") {
      resetScores();
      await interaction.reply("Classement réinitialisé. Toute cette souffrance statistique a disparu.");
    }
  }

  if (interaction.isButton()) {
    const game = activeGames.get(interaction.user.id);

    if (!game) {
      await interaction.reply({
        content: "Aucun quiz actif pour toi. Lance `/quiz`. Oui, il faut commencer avant de répondre.",
        ephemeral: true
      });
      return;
    }

    const choice = Number(interaction.customId.replace("answer_", ""));
    const current = game.questions[game.index];
    const isCorrect = choice === current.c;
    if (isCorrect) game.score += 1;
    game.index += 1;

    if (game.index >= game.questions.length) {
      activeGames.delete(interaction.user.id);
      const saved = addScore(game.userId, game.username, game.score);

      const embed = new EmbedBuilder()
        .setTitle("Résultat final")
        .setDescription(
          `${isCorrect ? "✅" : "❌"} Dernière réponse : ${isCorrect ? glados.correct() : glados.wrong()}\n\n` +
          `🧪 ${glados.end()}\n\n` +
          `🎯 Score : **${game.score}/${game.questions.length}**\n` +
          `🏅 Total personnel : **${saved.points} pts**`
        )
        .setColor(game.score >= 4 ? 0x16a34a : 0xdc2626);

      await interaction.update({ content: "", embeds: [embed], components: [] });
      return;
    }

    await interaction.update({
      content: `${isCorrect ? "✅" : "❌"} ${isCorrect ? glados.correct() : glados.wrong()}`,
      embeds: [buildQuestionEmbed(game)],
      components: buildButtons(game)
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
