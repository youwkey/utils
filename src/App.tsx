import { Box, Text, useApp } from 'ink';
import { FC, useState } from 'react';

import { GeneratePasswordScreen, MenuScreen, NetworkScreen } from './screens/index.js';
import { Screen } from './types.js';

export const App: FC = () => {
  const [screen, setScreen] = useState<Screen>('MENU');
  const { exit } = useApp();

  const handleSelect = (target: Screen) => {
    setScreen(target);
  };
  const handleBack = () => {
    setScreen('MENU');
  };

  return (
    <Box flexDirection="column" height="100%">
      {/* Header */}
      <Box borderStyle="single" paddingX={1}>
        <Text color="cyan">MyApp</Text>
      </Box>

      {/* Main */}
      <Box flexDirection="column" padding={1}>
        {screen === 'MENU' && <MenuScreen onSelect={handleSelect} onExit={exit} />}
        {screen === 'NETWORK' && <NetworkScreen onBack={handleBack} />}
        {screen === 'GENERATE_PASSWORD' && <GeneratePasswordScreen onBack={handleBack} />}
      </Box>

      {/* Footer */}
      <Box borderStyle="single" paddingX={1}>
        <Text dimColor>{screen === 'MENU' ? '↑↓/jk: Move | Enter: Select | Esc: Quit' : 'Esc: Back'}</Text>
      </Box>
    </Box>
  );
};
