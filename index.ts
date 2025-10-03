import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey, sendAndConfirmTransaction, SystemProgram, Transaction, TransactionInstruction } from '@solana/web3.js';
import { encodeURL, validateTransfer, parseURL, findReference } from '@solana/pay';
import BigNumber from 'bignumber.js';

const keypair = Keypair.generate(); // Customer wallet
const merchantKeypair = Keypair.generate(); // Merchant wallet
const connection = new Connection("http://127.0.0.1:8899");

const wallet = merchantKeypair.publicKey; // Payment goes TO merchant
const amount = new BigNumber(0.01);
const reference = Keypair.generate().publicKey;
const label = 'Example Store';
const message = 'Thanks for your business!';
const memo = 'Example Memo';

async function setupWallet() {
    console.log('1. Setting up wallet with airdrop...');
    const airdropSignature = await connection.requestAirdrop(keypair.publicKey, 3 * LAMPORTS_PER_SOL);
    await connection.confirmTransaction(airdropSignature);
    
    const balance = await connection.getBalance(keypair.publicKey);
    console.log(`Wallet balance: ${balance / LAMPORTS_PER_SOL} SOL`);
}

async function generateUrl(
    recipient: PublicKey,
    amount: BigNumber,
    reference: PublicKey,
    label: string,
    message: string,
    memo: string
) {
    const url: URL = encodeURL({ recipient, amount, reference, label, message, memo });
    console.log( url);
    return url;

}
async function createTransaction(url: URL , keypair: Keypair) {
    const { recipient , amount , reference, label, message , memo} = parseURL(url);
    if(!label || !message || !memo){
        throw new Error('Missing label, message or memo');
    }
    const  tx = new Transaction();
    if(memo != null){
        tx.add(
            new TransactionInstruction({
                programId: new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'),
                keys:[],
                data: Buffer.from(memo, 'utf8'),
            }
        )
    );
    }
    if(amount != null){
        const ix = SystemProgram.transfer({
            fromPubkey: keypair.publicKey,
            toPubkey: recipient,
            lamports: amount.multipliedBy(LAMPORTS_PER_SOL).integerValue(BigNumber.ROUND_FLOOR).toNumber()
        }
    );
        if(reference != null){
        const ref = Array.isArray(reference) ? reference : [reference];
        for(const r of ref){
            ix.keys.push({pubkey: r, isSigner: false, isWritable: false});
        }
    }
        tx.add(ix);
    }

    const transferSignature = await sendAndConfirmTransaction(connection, tx, [keypair]);
    console.log('Transfer signature', transferSignature);
}

async function verifyTx(
    recipient: PublicKey,
    amount: BigNumber,
    reference: PublicKey,
    memo: string
) {
    console.log(`5. Verifying the payment`);
    // Merchant app locates the transaction signature from the unique reference address it provided in the transfer link
    const found = await findReference(connection, reference);

    // Merchant app should always validate that the transaction transferred the expected amount to the recipient
    const response = await validateTransfer(
        connection,
        found.signature,
        {
            recipient,
            amount,
            reference,
            memo
        },
        { commitment: 'confirmed' }
    );
    return response;
}

async function main() {
    try {
        // Step 1: Setup wallet with airdrop
        await setupWallet();
        
        // Step 2: Generate payment URL
        console.log('2. Generating payment URL...');
        const url = await generateUrl(wallet, amount, reference, label, message, memo);
        
        // Step 3: Create and send transaction
        console.log('3. Creating and sending transaction...');
        await createTransaction(url, keypair);
        
        // Step 4: Verify the transaction
        console.log('4. Verifying the payment...');
        const verification = await verifyTx(wallet, amount, reference, memo);
        console.log(' Payment verified successfully!', verification);
        
        console.log(' Complete Solana Pay flow executed successfully!');
    } catch (error) {
        console.error('Error:', error instanceof Error ? error.message : String(error));
    }
}

main();