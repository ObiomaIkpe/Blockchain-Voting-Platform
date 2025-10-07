import { ethers } from 'ethers';

export function verifySignature(
  address: string,
  message: string,
  signature: string,
): boolean {
  const recovered = ethers.verifyMessage(message, signature);
  return recovered.toLowerCase() === address.toLowerCase();
}
