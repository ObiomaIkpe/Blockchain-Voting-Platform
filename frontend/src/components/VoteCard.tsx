import { ethers } from 'ethers';
import { vote } from '../lib/api';

interface Props {
  candidateId: number;
  candidateName: string;
}

export default function VoteCard({ candidateId, candidateName }: Props) {
  async function handleVote() {
    if (!window.ethereum)
      throw new Error('MetaMask not found. Please install it.');

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    const message = `Authorize vote for ${candidateName} (#${candidateId})`;
    const signature = await signer.signMessage(message);

    const res = await vote(address, candidateId, signature, message);
    alert(`Vote submitted! TX Hash: ${res.txHash}`);
  }

  return (
    <div className="border p-4 rounded-lg">
      <h2 className="text-lg font-semibold">{candidateName}</h2>
      <button
        onClick={handleVote}
        className="bg-green-600 text-white px-4 py-2 mt-2 rounded"
      >
        Vote
      </button>
    </div>
  );
}
