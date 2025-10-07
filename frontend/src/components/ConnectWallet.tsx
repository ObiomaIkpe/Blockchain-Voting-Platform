// src/components/ConnectWallet.tsx
import { useState } from 'react';
import { ethers } from 'ethers';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export default function ConnectWallet({
  onConnected,
}: {
  onConnected?: (address: string, signer: ethers.Signer) => void;
}) {
  const [address, setAddress] = useState<string | null>(null);

  async function connect() {
    if (!window.ethereum) {
      alert('Please install MetaMask.');
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const addr = await signer.getAddress();

    setAddress(addr);
    onConnected?.(addr, signer);
  }

  return (
    <button
      onClick={connect}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
    >
      {address ? `Connected: ${address.slice(0, 6)}...` : 'Connect Wallet'}
    </button>
  );
}
