"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contractConfig = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.contractConfig = {
    rpcUrl: process.env.RPC_URL,
    privateKey: process.env.PRIVATE_KEY,
    contractAddress: process.env.CONTRACT_ADDRESS,
};
1759843869.902;
//# sourceMappingURL=contract.config.js.map