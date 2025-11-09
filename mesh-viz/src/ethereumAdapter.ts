import { VizceralGraph, EthereumBlock, EthereumTransaction, EthereumNetworkInfo } from './types';

const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4001';
const BACKEND_WS_URL = process.env.REACT_APP_BACKEND_WS_URL || 'ws://localhost:4001';

export interface EthereumSnapshot {
  block: EthereumBlock | null;
  transactions: EthereumTransaction[];
  networkInfo: EthereumNetworkInfo;
}

export const ethereumClient = {
  getSnapshotAsync: async (): Promise<EthereumSnapshot> => {
    const response = await fetch(`${BACKEND_BASE_URL}/api/snapshot`);
    const responseJson = await response.json();
    return responseJson;
  },

  getVizsceralGraphAsync: async (): Promise<VizceralGraph> => {
    // Create a simple graph showing Ethereum network
    // For visualization purposes, we'll create symbolic nodes
    const nodes = [
      {
        name: 'ethereum-mainnet',
        displayName: 'Ethereum Mainnet',
        class: 'normal',
      },
      {
        name: 'infura-node',
        displayName: 'Infura Node',
        class: 'normal',
      },
      {
        name: 'blockchain',
        displayName: 'Blockchain',
        class: 'normal',
      },
    ];

    const connections = [
      {
        source: 'infura-node',
        target: 'ethereum-mainnet',
        metrics: { normal: 100 },
      },
      {
        source: 'ethereum-mainnet',
        target: 'blockchain',
        metrics: { normal: 100 },
      },
    ];

    return {
      nodes,
      connections,
    };
  },
};

export const createEthereumWebSocketClient = () => {
  return new WebSocket(BACKEND_WS_URL);
};
