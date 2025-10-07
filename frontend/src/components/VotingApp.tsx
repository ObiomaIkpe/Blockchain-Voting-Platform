import { useEffect, useState } from 'react';
import { useVotingContract } from '../hooks/useVotingContract';

interface Candidate {
  name: string;
  voteCount: bigint;
}

export default function VotingApp() {
  const { contract, account, connectWallet } = useVotingContract();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadCandidates() {
    if (!contract) return;
    const data = await contract.getCandidates();
    setCandidates(data);
  }

  async function handleVote(candidateId: number) {
    if (!contract) return;
    setLoading(true);
    try {
      const tx = await contract.vote(candidateId);
      await tx.wait();
      await loadCandidates();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (contract) loadCandidates();
  }, [contract]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-8">
      {!account ? (
        <button
          onClick={connectWallet}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Connect Wallet
        </button>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-6">Voting DApp</h1>
          <div className="space-y-4 w-full max-w-md">
            {candidates.map((c, i) => (
              <div
                key={i}
                className="flex justify-between bg-white p-4 rounded-lg shadow"
              >
                <span>{c.name}</span>
                <div className="flex gap-3">
                  <span className="font-semibold">
                    {c.voteCount.toString()}
                  </span>
                  <button
                    onClick={() => handleVote(i)}
                    className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    disabled={loading}
                  >
                    Vote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
