# Solana Pay Demo

A complete implementation demonstrating the Solana Pay protocol for seamless blockchain payments using TypeScript.

## 🚀 Features

- **Payment URL Generation**: Creates Solana Pay URLs with encoded payment information
- **Transaction Processing**: Handles SOL transfers with memo attachments
- **Payment Verification**: Validates completed transactions using reference addresses
- **Local Development**: Works with Solana's local test validator

## 🛠️ Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Solana CLI](https://docs.solana.com/cli/install-solana-cli-tools) 
- TypeScript knowledge

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/satvik-svg/Solana-Pay.git
   cd Solana-Pay
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Demo

### 1. Start Solana Test Validator
```bash
solana-test-validator
```

### 2. Run the Demo
```bash
npx ts-node index.ts
```

## 📋 What the Demo Does

The demo executes a complete Solana Pay workflow:

1. **Wallet Setup** - Creates and funds a customer wallet with 3 SOL
2. **URL Generation** - Creates a Solana Pay URL with payment details
3. **Transaction Creation** - Builds and sends a transaction with memo
4. **Payment Verification** - Validates the transaction using reference addresses

### Sample Output
```
1. Setting up wallet with airdrop...
Wallet balance: 3 SOL
2. Generating payment URL...
solana:9YiEmA2uBwP9atWBGRQZWR2nY2iJz3h6d6xpJMfukQ39?amount=0.01&reference=...
3. Creating and sending transaction...
Transfer signature: 4Zx...abc
4. Verifying the payment...
✅ Payment verified successfully!
🎉 Complete Solana Pay flow executed successfully!
```

## 🔧 Key Components

### Payment URL Structure
```typescript
const url = encodeURL({
  recipient: merchantWallet,      // Where payment goes
  amount: new BigNumber(0.01),    // 0.01 SOL
  reference: referenceKeypair,    // Unique transaction reference
  label: 'Example Store',         // Merchant name
  message: 'Thanks for business!', // Success message
  memo: 'Example Memo'            // Transaction memo
});
```

### Transaction Verification
```typescript
const verification = await validateTransfer(
  connection,
  transactionSignature,
  {
    recipient,
    amount,
    reference,
    memo
  }
);
```

## 📚 Dependencies

- **@solana/pay** - Official Solana Pay SDK
- **@solana/web3.js** - Solana blockchain interaction
- **bignumber.js** - Precise decimal arithmetic for crypto amounts

## 🔗 Useful Links

- [Solana Pay Documentation](https://docs.solanapay.com/)
- [Solana Web3.js Guide](https://docs.solana.com/developing/clients/javascript-api)
- [Solana Cookbook](https://solanacookbook.com/)

## 🧪 Development Notes

- The demo uses Solana's local test validator (`http://127.0.0.1:8899`)
- Test-ledger files are automatically generated and git-ignored
- Keypairs are generated fresh on each run for demonstration purposes

## 📄 License

ISC

## 🤝 Contributing

Feel free to open issues and pull requests for improvements!