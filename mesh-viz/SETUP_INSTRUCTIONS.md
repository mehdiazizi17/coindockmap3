# 🚀 Quick Setup Instructions

## Getting Your Free Infura API Key

The application requires an Infura API key to connect to the Ethereum blockchain. Follow these simple steps:

### Step 1: Create an Infura Account
1. Go to https://infura.io
2. Click "Sign Up" or "Get Started for Free"
3. Create your account (it's completely free!)

### Step 2: Create a New Project
1. After logging in, click "Create New Key" or "Create New Project"
2. Select **"Web3 API"** as the network
3. Give your project a name (e.g., "Ethereum Network Viz")
4. Click "Create"

### Step 3: Get Your Project ID
1. Click on your newly created project
2. You'll see your **PROJECT ID** - this is your API key!
3. Copy this Project ID

### Step 4: Update Your .env File
1. Open the `.env` file in the `mesh-viz` directory
2. Replace `YOUR_INFURA_PROJECT_ID` with your actual Project ID:

```env
REACT_APP_ETH_WS=wss://mainnet.infura.io/ws/v3/YOUR_ACTUAL_PROJECT_ID_HERE
REACT_APP_ETH_HTTP=https://mainnet.infura.io/v3/YOUR_ACTUAL_PROJECT_ID_HERE
PORT=4000
```

### Step 5: Start the Application
```bash
npm start
```

## Example .env File
```env
REACT_APP_ETH_WS=wss://mainnet.infura.io/ws/v3/abc123def456
REACT_APP_ETH_HTTP=https://mainnet.infura.io/v3/abc123def456
PORT=4000
```

## Troubleshooting

### Error: 401 Unauthorized
- Your Infura API key is invalid or expired
- Make sure you copied the Project ID correctly
- Check that you removed the placeholder text

### WebSocket Connection Failed
- Ensure your .env file is in the correct location (mesh-viz/.env)
- Restart the application after updating .env
- Check your internet connection

### Need Help?
- Infura Documentation: https://docs.infura.io
- Infura Support: https://support.infura.io

## What's Next?
Once you've added your Infura API key:
1. The backend will connect to Ethereum Mainnet
2. You'll see real-time blockchain data
3. New blocks will appear every ~12 seconds
4. Latest transactions will be displayed automatically

Enjoy your Ethereum network visualization! 🎉
