import './App.css'
import { TokenLaunchpad } from './components/TokenLaunchpad'
// wallet adapter imports
// wallet adapter imports
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import '@solana/wallet-adapter-react-ui/styles.css';

function App() {
  return (
    <ConnectionProvider endpoint='https://api.devnet.solana.com' >
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: 20
          }}>

            <WalletMultiButton className='absolute top-0 left-0' />
          </div>
          <TokenLaunchpad></TokenLaunchpad>
        </WalletModalProvider>

      </WalletProvider>
    </ConnectionProvider >
  )
}

export default App
