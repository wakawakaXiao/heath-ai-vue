import React, { useEffect, useMemo, useState } from "react";
import { ConnectionProvider, WalletProvider, useWallet, useConnection } from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
// import { WalletMultiButton, WalletDisconnectButton, WalletModalProvider } from "@solana/wallet-adapter-react-ui"
import { clusterApiUrl, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import dynamic from "next/dynamic";
import { useWalletModal } from '@solana/wallet-adapter-react-ui';

import { useUserStore } from '../store/user.js';
	
import { ElMessage, ElMessageBox } from 'element-plus';
import { getChallenge, login } from '../api/user.js';
import { SignatureUtils } from '../utils/signature.js';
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
	const userStore = useUserStore()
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
    const { publicKey} = useWallet();
    // 钱包余额
    const [balance, setBalance] = useState(0);
	
    useEffect(async() => {
		// 有钱包地址但未登录时
		// if(publicKey&&userStore.isLoggedIn==false){
		// 	let walletAddress = null;
		// 	try {
		// 		console.log('登录=================')
		// 		walletAddress = new PublicKey(publicKey).toString();
		// 		if (!walletAddress) {
		// 			throw new Error(t('钱包连接失败'));
		// 		}
		// 		// 获取后台challenge
		// 		const challenge = await getChallenge(walletAddress, 'solana');
		// 		// 生成签名
		// 		const signature = SignatureUtils.signLoginRequest(walletAddress, 'solana', challenge.nonce);
		// 		// 获取要使用的邀请码（来自URL，这是别人的邀请码）
		// 		const inviteCode = localStorage.getItem('invite_code');
		// 		// 后台登录
		// 		const loginResponse = await login(walletAddress, 'solana', challenge.nonce, signature, inviteCode || undefined);
			
		// 		if (loginResponse.success) {
		// 			// 记录到user store，包含邀请信息
		// 			userStore.setLogin(
		// 				walletAddress,
		// 				loginResponse.token,
		// 				loginResponse.userId,
		// 				loginResponse.inviteCode,    // 用户B自己的邀请码
		// 				loginResponse.inviteLink     // 用户B自己的邀请链接
		// 			);
		// 			// 显示登录成功提示
		// 			ElMessage.success(t('钱包登录成功！'));
		// 		} else {
		// 			throw new Error(loginResponse.message || t('后台认证失败'));
		// 		}
		// 	} catch (error) {
		// 		//TODO handle the exception
		// 	}
		// 	console.log('====================', new PublicKey(publicKey).toString())
		// }
      // const updateBalance = async () => {
      //   if (!connection || !publicKey) {
      //     console.error("Wallet not connected or connection unavailable");
      //     return;
      //   }
      //   try {
      //     // 监听钱包余额变化
      //     connection.onAccountChange(
      //       publicKey,
      //       (updateAccountInfo) => {
      //         setBalance(updateAccountInfo.lamports / LAMPORTS_PER_SOL);
      //       },
      //       {
      //         commitment: "confirmed",
      //       }
      //     );

      //     // 获取钱包余额
      //     const accountInfo = await connection.getAccountInfo(publicKey);

      //     if (accountInfo) {
      //       setBalance(accountInfo.lamports / LAMPORTS_PER_SOL);
      //     } else {
      //       throw new Error("Account info not found");
      //     }
      //   } catch (error) {
      //     console.error("Failed to retrieve account info:", error);
      //   }
      // };

      // updateBalance();
    }, [connection, publicKey]);

    return (
      <div className=""  >
        <WalletMultiButton ></WalletMultiButton>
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
		setVisible,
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
		return
        const signature = await sendTransaction(transaction, connection);
        console.log("Transaction signature:", signature);
		return
      } catch (error) {
        console.error("Failed to send transaction:", error);
      }
    };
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
