"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySignature = verifySignature;
const ethers_1 = require("ethers");
function verifySignature(address, message, signature) {
    const recovered = ethers_1.ethers.verifyMessage(message, signature);
    return recovered.toLowerCase() === address.toLowerCase();
}
//# sourceMappingURL=verify-signature.js.map