const fs = require("fs");
const path = require("path");

const scorePath = path.join(__dirname, "..", "data", "scores.json");

function readScores() {
  if (!fs.existsSync(scorePath)) return {};
  return JSON.parse(fs.readFileSync(scorePath, "utf8") || "{}");
}

function writeScores(scores) {
  fs.writeFileSync(scorePath, JSON.stringify(scores, null, 2), "utf8");
}

function addScore(userId, username, points) {
  const scores = readScores();
  if (!scores[userId]) scores[userId] = { username, points: 0, games: 0 };
  scores[userId].username = username;
  scores[userId].points += points;
  scores[userId].games += 1;
  writeScores(scores);
  return scores[userId];
}

function getRanking() {
  const scores = readScores();
  return Object.entries(scores)
    .map(([id, s]) => ({ id, ...s }))
    .sort((a, b) => b.points - a.points);
}

function resetScores() {
  writeScores({});
}

module.exports = { addScore, getRanking, resetScores };
