import * as https from 'node:https';
import os from 'node:os';

import axios from 'axios';
import { Box, Newline, Text, useInput } from 'ink';
import Spinner from 'ink-spinner';
import { FC, useEffect, useState } from 'react';

const getLocalIPv4Addresses = (): string[] => {
  const interfaces = os.networkInterfaces();
  return Object.values(interfaces)
    .filter((net) => !!net)
    .flat()
    .filter((net) => net.family === 'IPv4' && !net.internal)
    .map((net) => net.address);
};

const getGlobalIPv4Address = async (): Promise<string> => {
  const res = await axios.get<string>('https://ifconfig.me/ip', {
    httpsAgent: new https.Agent({ family: 4 }),
  });
  return res.data;
};

type Props = {
  onBack: () => void;
};

export const NetworkScreen: FC<Props> = ({ onBack }) => {
  const [localIPv4Addresses] = useState<string[]>(() => getLocalIPv4Addresses());
  const [globalIPv4Address, setGlobalIPv4Address] = useState<string | null>(null);

  useEffect(() => {
    getGlobalIPv4Address()
      .then((data) => {
        setGlobalIPv4Address(data);
      })
      .catch(() => {
        setGlobalIPv4Address('Network Error');
      });
  }, []);
  useInput((_input, key) => {
    if (key.escape) {
      onBack();
    }
  });

  return (
    <Box flexDirection="column">
      <Text bold color="cyan">
        Network Information
      </Text>
      <Text dimColor />
      <Newline />

      {/* IP */}
      <Box flexDirection="column">
        <Box>
          <Text bold>Local IP Address: </Text>
          <Text>{localIPv4Addresses.join(' , ')}</Text>
        </Box>
        <Box alignItems="center">
          <Text bold>Global IP Address: </Text>
          {globalIPv4Address ? <Text>{globalIPv4Address}</Text> : <Spinner type="line" />}
        </Box>
      </Box>
    </Box>
  );
};
