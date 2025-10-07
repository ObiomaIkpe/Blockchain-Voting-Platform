


export async function fetchCandidates() {
  const res = await fetch('http://localhost:3000/voting/candidates');
  return res.json();
}

export async function fetchWinner() {
  const res = await fetch('http://localhost:3000/voting/winner');
  return res.json();
}

export async function vote(
  address: string,
  candidateId: number,
  signature: string,
  message: string
) {
  const res = await fetch('http://localhost:3000/voting/vote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address, candidateId, signature, message }),
  });
  if (!res.ok) throw new Error('Vote failed');
  return res.json();
}

