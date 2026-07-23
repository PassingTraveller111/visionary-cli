import process from 'node:process';
import { handleArticleCommand } from './article.mjs';
import { handleAuthCommand } from './auth.mjs';
import { handleColumnCommand } from './column.mjs';
import { handleDraftCommand } from './draft.mjs';
import { initializeConfig } from './api.mjs';
import { fail, parseArgs, printUsage } from './shared.mjs';

export async function main(argv = process.argv.slice(2)) {
  await initializeConfig();
  const { command, subcommand, options } = parseArgs(argv);

  if (options.help || command === '--help' || !command) {
    printUsage();
    return;
  }

  if (command === 'auth') return handleAuthCommand(subcommand, options);
  if (command === 'draft') return handleDraftCommand(subcommand, options);
  if (command === 'article') return handleArticleCommand(subcommand, options);
  if (command === 'column') return handleColumnCommand(subcommand, options);

  throw new Error(`Unknown command: ${command}`);
}

export function run() {
  main().catch((error) => {
    fail(error.message, error.details);
  });
}
