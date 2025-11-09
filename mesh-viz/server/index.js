const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const { ethers } = require('ethers');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const ETH_WS = process.env.REACT_APP_ETH_WS || 'wss://mainnet.infura.io/ws/v3/c926aa9d76e342148ebdcde0a37aae3f';

// Check if using placeholder API key
if (ETH_WS.includes('YOUR_INFURA_PROJECT_ID')) {
  console.error('\n⚠️  WARNING: You are using a placeholder Infura API key!');
  console.error('Please update your .env file with your actual Infura Project ID');
  console.error('Get a free API key at: https://infura.io\n');
}

let provider;
let latestBlock = null;
let latestTransactions = [];
let networkInfo = {
  blockNumber: 0,
  gasPrice: '0',
  txCount: 0,
};

// Initialize Ethereum provider
async function initEthereumProvider() {
  console.log('Connecting to Ethereum...');
  console.log('Using WebSocket:', ETH_WS);

  provider = new ethers.WebSocketProvider(ETH_WS);

  // Subscribe to new blocks
  provider.on('block', async (blockNumber) => {
    try {
      console.log(`New block: ${blockNumber}`);
      const block = await provider.getBlock(blockNumber, true);

      if (block) {
        latestBlock = {
          number: block.number,
          hash: block.hash,
          timestamp: block.timestamp,
          transactions: block.transactions.slice(0, 20), // Limit to 20 transactions
          gasUsed: block.gasUsed.toString(),
          gasLimit: block.gasLimit.toString(),
          miner: block.miner,
          difficulty: block.difficulty ? block.difficulty.toString() : '0',
          txCount: block.transactions.length,
        };

        // Get gas price
        const feeData = await provider.getFeeData();
        networkInfo = {
          blockNumber: block.number,
          gasPrice: feeData.gasPrice ? ethers.formatUnits(feeData.gasPrice, 'gwei') : '0',
          txCount: block.transactions.length,
        };

        // Process transactions (limit to 20)
        latestTransactions = await Promise.all(
          block.transactions.slice(0, 20).map(async (txHash) => {
            try {
              const tx = await provider.getTransaction(txHash);
              if (tx) {
                return {
                  hash: tx.hash,
                  from: tx.from,
                  to: tx.to || 'Contract Creation',
                  value: ethers.formatEther(tx.value),
                  gasPrice: tx.gasPrice ? ethers.formatUnits(tx.gasPrice, 'gwei') : '0',
                  gasLimit: tx.gasLimit.toString(),
                  nonce: tx.nonce,
                  blockNumber: tx.blockNumber,
                };
              }
              return null;
            } catch (err) {
              console.error('Error fetching transaction:', err.message);
              return null;
            }
          })
        );

        latestTransactions = latestTransactions.filter(tx => tx !== null);

        // Broadcast to all WebSocket clients
        broadcastToClients({
          type: 'NEW_BLOCK',
          payload: {
            block: latestBlock,
            transactions: latestTransactions,
            networkInfo,
          },
        });
      }
    } catch (error) {
      console.error('Error processing block:', error.message);
    }
  });

  // Get initial block
  try {
    const blockNumber = await provider.getBlockNumber();
    const block = await provider.getBlock(blockNumber, true);

    if (block) {
      latestBlock = {
        number: block.number,
        hash: block.hash,
        timestamp: block.timestamp,
        transactions: block.transactions.slice(0, 20),
        gasUsed: block.gasUsed.toString(),
        gasLimit: block.gasLimit.toString(),
        miner: block.miner,
        difficulty: block.difficulty ? block.difficulty.toString() : '0',
        txCount: block.transactions.length,
      };

      const feeData = await provider.getFeeData();
      networkInfo = {
        blockNumber: block.number,
        gasPrice: feeData.gasPrice ? ethers.formatUnits(feeData.gasPrice, 'gwei') : '0',
        txCount: block.transactions.length,
      };
    }
  } catch (error) {
    console.error('Error getting initial block:', error.message);
  }

  console.log('Ethereum provider initialized');
}

// Broadcast to all WebSocket clients
function broadcastToClients(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// WebSocket connection handler
wss.on('connection', (ws) => {
  console.log('New WebSocket client connected');

  // Send current state to new client
  if (latestBlock) {
    ws.send(JSON.stringify({
      type: 'INITIAL_STATE',
      payload: {
        block: latestBlock,
        transactions: latestTransactions,
        networkInfo,
      },
    }));
  }

  ws.on('close', () => {
    console.log('WebSocket client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error.message);
  });
});

// REST API endpoints
app.get('/api/snapshot', async (req, res) => {
  try {
    res.json({
      block: latestBlock,
      transactions: latestTransactions,
      networkInfo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', connected: provider !== null });
});

// Start server
const PORT = process.env.BACKEND_PORT || process.env.PORT || 4000;

async function startServer() {
  await initEthereumProvider();

  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`WebSocket server running on ws://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
