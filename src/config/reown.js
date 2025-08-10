import {
	SolanaAdapter
} from '@reown/appkit-adapter-solana'
import {
	solana,
	solanaTestnet,
	solanaDevnet
} from '@reown/appkit/networks'

export const projectId = import.meta.env.VITE_PROJECT_ID

if (!projectId) {
	throw new Error('VITE_PROJECT_ID 环境变量未设置，请在 .env 文件中配置')
}

// Fix type compatibility by casting to the expected type
/** @type {import('@reown/appkit').AppKitNetwork[]} */
export const networks = [solana, solanaTestnet, solanaDevnet]

export const solanaWeb3JsAdapter = new SolanaAdapter() 