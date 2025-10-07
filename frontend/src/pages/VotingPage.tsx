import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import ABI from '../abi/Voting.json';
import VoteCard from '../components/VoteCard';

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS!;

export function CandidateList() {
  const [candidates, setCandidates] = useState<
    { name: string; voteCount: bigint }[]
  >([]);

  useEffect(() => {
    async function loadCandidates() {
      if (!window.ethereum) {
        alert('Please install MetaMask');
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
      const result = await contract.getCandidates();

      // result is an array of structs: [{name, voteCount}, ...]
      setCandidates(result);
    }

    loadCandidates();
  }, []);

  return (
    <div className="grid gap-4 mt-6">
      {candidates.map((c, index) => (
        <VoteCard key={index} candidateId={index} candidateName={c.name} />
      ))}
    </div>
  );
}
