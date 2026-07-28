# Bot Discord complet

Bot Node.js avec commandes slash, modération, configuration, jeux, utilitaires, logs, niveaux et économie.

## Fonctionnalités

- **100 commandes slash** réparties en 7 catégories
- **Modération** : ban, kick, timeout, mute, warn, purge, slowmode, lock, etc.
- **Configuration** : bienvenue/aurevoir, logs, modlogs, niveaux, autorole, muterole
- **Jeux** : 8ball, pierre-feuille-ciseaux, morpion, puissance 4, pendu, wordle, démineur, roulette, etc.
- **Utilitaires** : infos, avatar, bannière, météo, ping, etc.
- **Fun** : blagues, memes, citations, sondages, giveaways, etc.
- **Niveaux** : carte de rang générée avec Canvas, classement, gestion d'XP
- **Économie** : balance, daily, work, beg, pay, banque, classement des riches
- **Logs** : suppression/modification de messages, arrivées/départs, salons vocaux, modlogs
- **Base de données SQLite** (sql.js) sans dépendance native
- **Images** générées avec `@napi-rs/canvas`

## Déploiement sur Railway

1. Crée un nouveau projet Railway et connecte ton dépôt Git.
2. Dans les variables d'environnement Railway, ajoute :
   - `DISCORD_TOKEN` = token de ton bot
   - `CLIENT_ID` = ID application Discord
   - `GUILD_ID` = ID de ton serveur (optionnel, pour déploiement rapide des commandes sur un serveur)
3. Railway utilisera automatiquement `npm start`.
4. Déploie les commandes slash une fois avec : `npm run deploy` (localement ou via le shell Railway).

## Installation locale

```bash
npm install
```

## Configuration

Copie `.env.example` vers `.env` et remplis les variables.

```bash
DISCORD_TOKEN=VOTRE_TOKEN
CLIENT_ID=VOTRE_CLIENT_ID
GUILD_ID=ID_SERVEUR_TEST_OPTIONNEL
```

## Lancer le bot

```bash
npm start
```

## Déployer les commandes slash

```bash
npm run deploy
```

## Commandes

100 commandes slash. Utilise `/help` pour voir la liste complète.
