"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var VotingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VotingService = void 0;
const common_1 = require("@nestjs/common");
const voting_abi_json_1 = __importDefault(require("../blockchain/voting.abi.json"));
const config_1 = require("@nestjs/config");
const ethers_1 = require("ethers");
const iface = new ethers_1.Interface(voting_abi_json_1.default);
let VotingService = VotingService_1 = class VotingService {
    configService;
    logger = new common_1.Logger(VotingService_1.name);
    provider;
    signer;
    contract;
    contractAddress;
    constructor(configService) {
        this.configService = configService;
        const rpcUrl = this.configService.getOrThrow('RPC_URL');
        const privateKey = this.configService.getOrThrow('PRIVATE_KEY');
        this.contractAddress =
            this.configService.getOrThrow('CONTRACT_ADDRESS_V');
        this.provider = new ethers_1.JsonRpcProvider(rpcUrl);
        this.signer = new ethers_1.Wallet(privateKey, this.provider);
        this.contract = new ethers_1.Contract(this.contractAddress, voting_abi_json_1.default, this.signer);
    }
    async onModuleInit() {
        this.logger.log('Voting service initialized, listening for votes...');
        this.contract.on('Voted', (voter, candidateId, weight) => {
            this.logger.log(`Voter ${voter} voted ${weight} vote(s) for candidate ${candidateId}`);
        });
    }
    async getCandidates() {
        return this.contract.getCandidates();
    }
    async voteUser(candidateId) {
        const tx = await this.contract.vote(candidateId);
        this.logger.log(`Vote transaction sent: ${tx.hash}`);
        await tx.wait();
        this.logger.log('Vote confirmed on-chain.');
        return tx;
    }
    async getVoteWeight(address) {
        return await this.contract.getVoteWeight(address);
    }
    async vote(candidateId) {
        const tx = await this.contract.vote(candidateId);
        this.logger.log(` Vote transaction sent: ${tx.hash}`);
        await tx.wait();
        this.logger.log(` Vote confirmed on-chain.`);
        return tx;
    }
    async getWinner() {
        const [winnerName, winnerVotes] = await this.contract.getWinner();
        return { winnerName, winnerVotes: Number(winnerVotes) };
    }
};
exports.VotingService = VotingService;
exports.VotingService = VotingService = VotingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], VotingService);
//# sourceMappingURL=voting.service.js.map