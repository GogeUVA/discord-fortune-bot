import 'dotenv/config';
import { InstallGlobalCommands } from './utils.js';

const FORTUNE_COMMAND = {
  name: 'fortune',
  description: 'Receive an anime fortune',
  type: 1,
};

const ALL_COMMANDS = [FORTUNE_COMMAND];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);