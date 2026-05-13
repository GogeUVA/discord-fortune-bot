import 'dotenv/config';
import express from 'express';

import {
  InteractionType,
  InteractionResponseType,
  verifyKeyMiddleware,
} from 'discord-interactions';

import { getRandomFortune } from './fortunes.js';

const app = express();

const PORT = process.env.PORT || 3000;

app.post(
  '/interactions',
  verifyKeyMiddleware(process.env.PUBLIC_KEY),
  async function (req, res) {

    const { type, data } = req.body;

    // Discord verification ping
    if (type === InteractionType.PING) {
      return res.send({
        type: InteractionResponseType.PONG,
      });
    }

    // Slash commands
    if (type === InteractionType.APPLICATION_COMMAND) {

      if (data.name === 'fortune') {

        const fortune = getRandomFortune();

        return res.send({
          type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
          data: {
            content: `🔮 ${fortune}`,
          },
        });

      }

    }

    return res.status(400).send('Unknown interaction');
  }
);

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});