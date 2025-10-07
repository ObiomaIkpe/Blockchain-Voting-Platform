export async function vote(address, candidateId, signature, message) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/voting/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, candidateId, signature, message }),
    });
    return res.json();
}
//# sourceMappingURL=api.js.map