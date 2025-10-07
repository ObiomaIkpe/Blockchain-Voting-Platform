import { useState } from 'react';
import { ethers } from 'ethers';
export function useWallet() {
    const [address, setAddress] = useState(null);
    async function connect() {
        if (!window.ethereum)
            throw new Error('MetaMask not found');
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const addr = await signer.getAddress();
        setAddress(addr);
        return addr;
    }
    return { address, connect };
}
//# sourceMappingURL=useWallet.js.map