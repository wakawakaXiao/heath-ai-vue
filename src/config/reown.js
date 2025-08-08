import {
	SolanaAdapter
} from '@reown/appkit-adapter-solana'
import {
	solana,
	solanaTestnet,
	solanaDevnet
} from '@reown/appkit/networks'

export const projectId = import.meta.env.VITE_PROJECT_ID ||
	"5d4000f10432b3643562ebd2b369269b" // this is a public projectId only to use on localhost


if (!projectId) {
	throw new Error('VITE_PROJECT_ID is not set')
}

// Fix type compatibility by casting to the expected type
/** @type {import('@reown/appkit').AppKitNetwork[]} */
export const networks = [solana, solanaTestnet, solanaDevnet]

export const solanaWeb3JsAdapter = new SolanaAdapter() 