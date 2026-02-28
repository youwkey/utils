import { useInput } from 'ink';
import SelectInput from 'ink-select-input';
import { FC } from 'react';

import { Screen } from '../types.js';

const MENU_ITEMS: { label: string; value: Screen }[] = [
  { label: 'Network', value: 'NETWORK' },
  { label: 'Generate Password', value: 'GENERATE_PASSWORD' },
];

type Props = {
  onSelect: (screen: Screen) => void;
  onExit: () => void;
};

export const MenuScreen: FC<Props> = ({ onSelect, onExit }) => {
  useInput((_input, key) => {
    if (key.escape) {
      onExit();
    }
  });

  return (
    <SelectInput
      items={MENU_ITEMS}
      onSelect={(item) => {
        onSelect(item.value);
      }}
    />
  );
};
