"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreService = void 0;
const common_1 = require("@nestjs/common");
const ethers_1 = require("ethers");
const contract_config_1 = require("src/blockchain/contract.config");
const SimpleStorage_abi_json_1 = __importDefault(require("../blockchain/SimpleStorage.abi.json"));
let CoreService = class CoreService {
    provider;
    wallet;
    contract;
    onModuleInit() {
        this.provider = new ethers_1.ethers.JsonRpcProvider(contract_config_1.contractConfig.rpcUrl);
        this.wallet = new ethers_1.ethers.Wallet(contract_config_1.contractConfig.privateKey, this.provider);
        this.contract = new ethers_1.ethers.Contract(contract_config_1.contractConfig.contractAddress, SimpleStorage_abi_json_1.default, this.wallet);
    }
    async get() {
        const value = await this.contract.retrieve();
        return Number(value.toString());
    }
    async set(value) {
        const tx = await this.contract.store(value);
        const receipt = await tx.wait();
        return receipt.transactionHash;
    }
};
exports.CoreService = CoreService;
exports.CoreService = CoreService = __decorate([
    (0, common_1.Injectable)()
], CoreService);
//# sourceMappingURL=core.service.js.map