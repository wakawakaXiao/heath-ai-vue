import React, { useEffect, useMemo, useState } from "react";
import { ConnectionProvider, WalletProvider, useWallet, useConnection } from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
// import { WalletMultiButton, WalletDisconnectButton, WalletModalProvider } from "@solana/wallet-adapter-react-ui"
import { clusterApiUrl, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import dynamic from "next/dynamic";
import { useWalletModal } from '@solana/wallet-adapter-react-ui';

import { useUserStore } from '../store/user.js';
	const userStore = useUserStore()
// 动态导入钱包组件
const WalletMultiButton = dynamic(async () => (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton, {
  ssr: false,
});

const WalletDisconnectButton = dynamic(
  async () => (await import("@solana/wallet-adapter-react-ui")).WalletDisconnectButton,
  { ssr: false }
);

const WalletModalProvider = dynamic(async () => (await import("@solana/wallet-adapter-react-ui")).WalletModalProvider, {
  ssr: false,
});

export default function Wallets() {
	
  // 定义网络
  const network = WalletAdapterNetwork.Devnet;
  // 获取网络的RPC节点
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);
  // const connection = new Connection(clusterApiUrl(network));

  // console.log("连接网络", connection);
  // console.log("rpc节点", endpoint);
  // console.log("网络类型", network);
  // endpoint：https://api.devnet.solana.com
  // network：devnet
  // 钱包
  const wallets = useMemo(
    () => [
      // new SolflareWalletAdapter(),
      /**
       * Wallets that implement either of these standards will be available automatically.
       *
       *   - Solana Mobile Stack Mobile Wallet Adapter Protocol
       *     (https://github.com/solana-mobile/mobile-wallet-adapter)
       *   - Solana Wallet Standard
       *     (https://github.com/anza-xyz/wallet-standard)
       *
       * If you wish to support a wallet that supports neither of those standards,
       * instantiate its legacy wallet adapter here. Common legacy adapters can be found
       * in the npm package `@solana/wallet-adapter-wallets`.
       */
    ],
    []
  );

  // Wallet 组件1
  const WalletOne = () => {
    // 连接对象
    const { connection } = useConnection();
    // 公钥对象
    const { publicKey } = useWallet();
    // 钱包余额
    const [balance, setBalance] = useState(0);
	console.log(1,connection)
	if(publicKey)console.log('====================', new PublicKey(publicKey).toString())
	
    useEffect(() => {
		console.log(112)
      const updateBalance = async () => {
        if (!connection || !publicKey) {
          console.error("Wallet not connected or connection unavailable");
          return;
        }
        try {
          // 监听钱包余额变化
          connection.onAccountChange(
            publicKey,
            (updateAccountInfo) => {
              setBalance(updateAccountInfo.lamports / LAMPORTS_PER_SOL);
            },
            {
              commitment: "confirmed",
            }
          );

          // 获取钱包余额
          const accountInfo = await connection.getAccountInfo(publicKey);

          if (accountInfo) {
            setBalance(accountInfo.lamports / LAMPORTS_PER_SOL);
          } else {
            throw new Error("Account info not found");
          }
        } catch (error) {
          console.error("Failed to retrieve account info:", error);
        }
      };

      updateBalance();
    }, [connection, publicKey]);

    return (
      <div className="flex flex-col gap-2">
        <WalletMultiButton ></WalletMultiButton>
        <p>{publicKey ? `Balance: ${balance} SOL` : ""}</p>
      </div>
    );
  };

  // Send Sol 组件
  const SendSol = () => {
	  
	  const { setVisible } = useWalletModal();
    const { connection } = useConnection();
    const { publicKey, sendTransaction ,disconnect} = useWallet();
    const [recipientAddress, setRecipientAddress] = useState("");
    const [amount, setAmount] = useState(0);
	userStore.setAdapter({
		connection,
		publicKey,
		Transaction,
		sendTransaction,
		PublicKey,
		disconnect,
		setVisible
	})
    const sendTx = async () => {
	console.log(3,connection)
      if (!connection || !publicKey || !recipientAddress || !amount) {
        console.error("Wallet not connected or connection unavailable");
        return;
      }
		const {
			blockhash
		} = await connection.getLatestBlockhash();
		console.log(blockhash);
      // 接收地址
      const recipientPublicKey = new PublicKey(recipientAddress);
		console.log('555',new PublicKey(publicKey).toString())
	
      // 创建交易&添加指令
      const transaction = new Transaction({
		  'recentBlockhash': blockhash,
		  feePayer: publicKey,
	  }).add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: recipientPublicKey,
          lamports: amount * LAMPORTS_PER_SOL,
        })
      );

      try {
		// 发送交易
		console.log('transaction',transaction);
        const signature = await sendTransaction(transaction, connection);
        console.log("Transaction signature:", signature);
		return
      } catch (error) {
        console.error("Failed to send transaction:", error);
      }
    };
    // return (
    //   <div className="flex flex-col gap-2">
    //     <input
    //       className="border border-gray-300 rounded-md p-2 dark:text-black"
    //       type="text"
    //       placeholder="Recipient Address"
    //       onChange={(e) => setRecipientAddress(e.target.value)}
    //     />
    //     <input
    //       className="border border-gray-300 rounded-md p-2 dark:text-black"
    //       type="number"
    //       placeholder="Amount (SOL)"
    //       onChange={(e) => setAmount(Number(e.target.value))}
    //     />
    //     <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold p-2 rounded-md" onClick={sendTx}>
    //       Send SOL
    //     </button>
    //   </div>
    // );
  };

  return (
    <div suppressHydrationWarning>
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>
            <div className="items-center justify-items-center p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
              <div className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
                <WalletOne />
                <SendSol />
              </div>
            </div>
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </div>
  );
}
