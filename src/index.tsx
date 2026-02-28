#!/usr/bin/env node
import { enterAlternativeScreen, exitAlternativeScreen } from 'ansi-escapes';
import { render } from 'ink';

import { App } from './App.js';

process.stdout.write(enterAlternativeScreen);

const { waitUntilExit } = render(<App />);

await waitUntilExit().then(() => {
  process.stdout.write(exitAlternativeScreen);
});
