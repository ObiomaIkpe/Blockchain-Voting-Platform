import { useWallet } from '../hooks/useWallet';
export default function ConnectWallet() {
    const { address, connect } = useWallet();
    return (<div className="p-4 text-center">
      {address ? (<p className="text-green-500">Connected: {address}</p>) : (<button onClick={connect} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Connect Wallet
        </button>)}
    </div>);
}
//# sourceMappingURL=ConnectWallet.js.map