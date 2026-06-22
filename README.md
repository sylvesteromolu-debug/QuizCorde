# Bot Discord Quiz sarcastique type GLaDOS

## Fonctions
- `/quiz` : lance un quiz avec boutons Discord.
- `/rank` : affiche le classement.
- `/reset-score` : remet les scores à zéro.
- Thèmes : culture, fonction publique, capitales, anglais, espagnol.
- Score sauvegardé dans `data/scores.json`.

## Installation

### 1. Créer le bot
Va sur Discord Developer Portal :
- Crée une application.
- Onglet Bot → crée le bot.
- Copie le token.

### 2. Inviter le bot
OAuth2 → URL Generator :
- coche `bot`
- coche `applications.commands`

Permissions :
- Send Messages
- Use Slash Commands
- Embed Links
- Read Message History

### 3. Configurer
Renomme `.env.example` en `.env`, puis remplis :

```env
DISCORD_TOKEN=...
CLIENT_ID=...
GUILD_ID=...
```

Pour récupérer les IDs :
- Active le mode développeur dans Discord.
- Clic droit sur ton serveur → Copier l'identifiant = GUILD_ID.
- Dans le Developer Portal, Application ID = CLIENT_ID.

### 4. Lancer
```bash
npm install
npm run deploy
npm start
```

## Hébergement
Tu peux le tester sur ton PC. Ensuite, tu peux l'héberger sur Render, Railway ou un VPS.
