import { randomInt } from 'node:crypto';

import clipboard from 'clipboardy';
import { Box, Newline, Text, useInput } from 'ink';
import TextInput from 'ink-text-input';
import { FC, useState } from 'react';

type Props = {
  onBack: () => void;
};

type Section = 'length' | 'charsets' | 'generate';
const SECTIONS: Section[] = ['length', 'charsets', 'generate'];

const OPTION_KEYS = ['lowercase', 'uppercase', 'numbers', 'symbols'] as const;
type OptionKey = (typeof OPTION_KEYS)[number];
type CharOptions = Record<OptionKey, boolean>;

const CHARSETS: Record<OptionKey, string> = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

const LABELS: Record<OptionKey, string> = {
  lowercase: 'Lowercase (a-z)',
  uppercase: 'Uppercase (A-Z)',
  numbers: 'Numbers (0-9)',
  symbols: 'Symbols (!@#$...)',
};

const generatePassword = (length: number, options: CharOptions): string => {
  let charset = '';
  for (const key of OPTION_KEYS) {
    if (options[key]) {
      charset += CHARSETS[key];
    }
  }
  if (charset.length === 0) return '';
  return Array.from({ length }, () => charset[randomInt(charset.length)]).join('');
};

export const GeneratePasswordScreen: FC<Props> = ({ onBack }) => {
  const [section, setSection] = useState<Section>('length');
  const [lengthValue, setLengthValue] = useState('16');
  const [charsetCursor, setCharsetCursor] = useState(0);
  const [options, setOptions] = useState<CharOptions>({
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const moveFocus = (direction: 1 | -1) => {
    setSection((prev) => {
      const idx = SECTIONS.indexOf(prev);
      const next = idx + direction;
      if (next < 0) return SECTIONS[SECTIONS.length - 1];
      if (next >= SECTIONS.length) return SECTIONS[0];
      return SECTIONS[next];
    });
    setMessage('');
  };

  const handleGenerate = () => {
    const hasAnyOption = Object.values(options).some(Boolean);
    if (!hasAnyOption) {
      setMessage('Select at least one character type');
      return;
    }
    const len = Math.max(4, Math.min(128, Number(lengthValue) || 16));
    const pw = generatePassword(len, options);
    setPassword(pw);
    clipboard.writeSync(pw);
    setMessage('Generated & Copied!');
  };

  useInput((input, key) => {
    if (key.escape) {
      onBack();
      return;
    }
    if (key.tab) {
      moveFocus(key.shift ? -1 : 1);
      return;
    }
    if (section === 'charsets') {
      if (key.upArrow || input === 'k') {
        setCharsetCursor((prev) => (prev > 0 ? prev - 1 : OPTION_KEYS.length - 1));
      }
      if (key.downArrow || input === 'j') {
        setCharsetCursor((prev) => (prev < OPTION_KEYS.length - 1 ? prev + 1 : 0));
      }
      if (input === ' ' || key.return) {
        const optKey = OPTION_KEYS[charsetCursor];
        setOptions((prev) => ({ ...prev, [optKey]: !prev[optKey] }));
      }
    }
    if (section === 'generate' && key.return) {
      handleGenerate();
    }
  });

  const handleLengthChange = (value: string) => {
    const filtered = value.replace(/\D/g, '');
    setLengthValue(filtered);
  };

  const handleLengthSubmit = () => {
    const num = Number(lengthValue);
    if (num < 4) setLengthValue('4');
    else if (num > 128) setLengthValue('128');
    moveFocus(1);
  };

  return (
    <Box flexDirection="column">
      <Text bold color="cyan">
        Password Generator
      </Text>
      <Text dimColor>Tab: next section | Shift+Tab: prev | Esc: back</Text>
      <Newline />

      {/* Length */}
      <Box>
        <Text bold={section === 'length'} color={section === 'length' ? 'cyan' : undefined}>
          Length:{' '}
        </Text>
        <TextInput
          value={lengthValue}
          focus={section === 'length'}
          onChange={handleLengthChange}
          onSubmit={handleLengthSubmit}
        />
      </Box>
      <Newline />

      {/* Character options */}
      <Text bold={section === 'charsets'} color={section === 'charsets' ? 'cyan' : undefined}>
        Character types:
      </Text>
      {OPTION_KEYS.map((optKey, index) => {
        const active = section === 'charsets' && charsetCursor === index;
        return (
          <Text key={optKey}>
            <Text color={active ? 'cyan' : undefined} bold={active}>
              {active ? '❯ ' : '  '}[{options[optKey] ? 'x' : ' '}] {LABELS[optKey]}
            </Text>
          </Text>
        );
      })}
      <Newline />

      {/* Generate */}
      <Text>
        <Text color={section === 'generate' ? 'cyan' : undefined} bold={section === 'generate'}>
          {section === 'generate' ? '❯ ' : '  '}[ Generate ]
        </Text>
      </Text>

      {/* Message */}
      {message !== '' && (
        <>
          <Newline />
          <Text color={message.includes('!') ? 'green' : 'yellow'}>{message}</Text>
        </>
      )}

      {/* Generated password */}
      {password !== '' && (
        <>
          <Newline />
          <Box borderStyle="round" paddingX={1}>
            <Text color="green" bold>
              {password}
            </Text>
          </Box>
        </>
      )}
    </Box>
  );
};
