import { useState, useEffect } from 'react';
import { BrowserProvider, Contract } from 'ethers';
import abi from '../abi/Voting.json';
const CONTRACT_ADDRESS = '0xCa8FE6283b4e17912c8AF61E9b981312384d98dC';
export function useVotingContract() {
    const [provider, setProvider] = useState();
    const [signer, setSigner] = useState();
    const [account, setAccount] = useState('');
    const [contract, setContract] = useState();
    useEffect(() => {
        if (window.ethereum) {
            const _provider = new BrowserProvider(window.ethereum);
            setProvider(_provider);
        }
    }, []);
    async function connectWallet() {
        if (!provider)
            throw new Error('No provider found');
        const accounts = await provider.send('eth_requestAccounts', []);
        const _signer = await provider.getSigner();
        setSigner(_signer);
        setAccount(accounts[0]);
        const _contract = new Contract(CONTRACT_ADDRESS, abi, _signer);
        setContract(_contract);
    }
    return { provider, signer, contract, account, connectWallet };
}
//# sourceMappingURL=useVotingContract.js.map