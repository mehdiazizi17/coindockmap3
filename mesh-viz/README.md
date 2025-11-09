# Ethereum Network Viz

![screenshot](screenshot.png)

A real-time Ethereum network visualization dashboard that displays live blockchain data including blocks, transactions, and network metrics.

## Features

- **Live Ethereum Blocks**: Watch new blocks being mined in real-time
- **Transaction Stream**: View the latest transactions from each block (limited to top 20 for performance)
- **Network Metrics**: Monitor current block number, gas prices, and transaction counts
- **Interactive Visualization**: D3-based network graph showing Ethereum nodes and connections
- **Real-time Updates**: WebSocket connection for instant data streaming

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Infura API key (free tier available at https://infura.io)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/0xProject/mesh-viz.git
cd mesh-viz
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory by copying the example:

```bash
cp .env.example .env
```

Edit the `.env` file and add your Infura API key:

```env
REACT_APP_ETH_WS=wss://mainnet.infura.io/ws/v3/YOUR_INFURA_PROJECT_ID
REACT_APP_ETH_HTTP=https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID
PORT=4000
```

**How to get an Infura API key:**

1. Go to https://infura.io and sign up for a free account
2. Create a new project
3. Copy your Project ID
4. Replace `YOUR_INFURA_PROJECT_ID` in the `.env` file with your actual Project ID

### 4. Start the Application

The application consists of two parts:
- **Backend server**: Connects to Ethereum and streams data via WebSocket
- **Frontend client**: React application that visualizes the data

Start both with a single command:

```bash
npm start
```

This will:
- Start the backend server on port 4000
- Start the React development server on port 3000
- Automatically open your browser to http://localhost:3000

### 5. Manual Start (Optional)

If you prefer to run the backend and frontend separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Project Structure

```
mesh-viz/
├── server/
│   └── index.js           # Backend Node.js server with Ethereum integration
├── src/
│   ├── components/
│   │   ├── App.tsx        # Main application component
│   │   ├── Navigation.tsx # Top navigation bar
│   │   ├── Card.tsx       # Reusable card component
│   │   └── Vizceral.tsx   # Network visualization component
│   ├── ethereumAdapter.ts # Ethereum connection adapter
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── index.tsx          # Application entry point
├── .env                   # Environment variables (create this)
├── .env.example           # Environment template
└── package.json           # Dependencies and scripts
```

## How It Works

### Backend (server/index.js)

The backend server:
1. Connects to Ethereum Mainnet via Infura using ethers.js
2. Subscribes to new block events using WebSocket
3. Fetches block details and transactions for each new block
4. Broadcasts data to all connected clients via WebSocket
5. Provides REST API endpoints for initial data snapshot

### Frontend (React + TypeScript)

The frontend:
1. Connects to the backend WebSocket server
2. Receives real-time block and transaction updates
3. Displays data in multiple panels:
   - Latest Transactions table
   - Network Status metrics
   - Block Information details
   - Network visualization graph
4. Updates automatically when new blocks are mined

## Available Scripts

- `npm start` - Start both backend and frontend concurrently
- `npm run server` - Start only the backend server
- `npm run client` - Start only the React frontend
- `npm run build` - Build the production-ready frontend
- `npm test` - Run tests
- `npm run lint` - Run TypeScript linter

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_ETH_WS` | Ethereum WebSocket endpoint | `wss://mainnet.infura.io/ws/v3/YOUR_ID` |
| `REACT_APP_ETH_HTTP` | Ethereum HTTP endpoint | `https://mainnet.infura.io/v3/YOUR_ID` |
| `PORT` | Backend server port | `4000` |

### Performance Tuning

The application limits the number of transactions displayed to 20 per block to maintain performance. You can adjust this in `server/index.js`:

```javascript
// Line 35 and similar locations
transactions: block.transactions.slice(0, 20), // Change 20 to your desired limit
```

## Troubleshooting

### WebSocket Connection Errors

If you see WebSocket errors in the console:
1. Ensure the backend server is running on port 4000
2. Check that your Infura API key is valid
3. Verify your firewall allows WebSocket connections

### "Invalid API Key" Error

Make sure you've:
1. Created a `.env` file (not just `.env.example`)
2. Added your actual Infura Project ID
3. Restarted the application after updating the `.env` file

### No Data Appearing

1. Check the browser console for errors
2. Verify the backend server is running (`npm run server`)
3. Ensure you have a stable internet connection
4. Check Infura service status at https://status.infura.io

## Technology Stack

- **Frontend**: React, TypeScript, Styled Components, Rebass, D3.js, Vizceral
- **Backend**: Node.js, Express, WebSocket (ws)
- **Blockchain**: ethers.js v6, Infura
- **Build Tools**: React Scripts, Concurrently

## Credits

Original mesh-viz project by 0x Protocol: https://github.com/0xProject/mesh-viz

Modified to display Ethereum network data with real-time blockchain monitoring.

## License

See the original project license.
