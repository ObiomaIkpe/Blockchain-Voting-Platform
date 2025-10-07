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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var VotingController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VotingController = void 0;
const common_1 = require("@nestjs/common");
const voting_service_1 = require("./voting.service");
const ethers_1 = require("ethers");
const vote_dto_1 = require("./dto/vote.dto");
let VotingController = VotingController_1 = class VotingController {
    votingService;
    logger = new common_1.Logger(VotingController_1.name);
    constructor(votingService) {
        this.votingService = votingService;
    }
    async getCandidates() {
        const candidates = await this.votingService.getCandidates();
        this.logger.log('Fetched candidates:', candidates);
        return candidates.map((c, i) => ({
            id: i,
            name: c.name,
            votes: Number(c.voteCount),
        }));
    }
    async getVoteWeight(address) {
        const weight = await this.votingService.getVoteWeight(address);
        return { address, weight: Number(weight) };
    }
    async vote(candidateId) {
        this.logger.log(`Submitting vote for candidate ID: ${candidateId}`);
        const tx = await this.votingService.vote(candidateId);
        return { message: 'Vote submitted', txHash: tx.hash };
    }
    async getWinner() {
        const winner = await this.votingService.getWinner();
        return winner;
    }
    async voteUser(body) {
        const { address, candidateId, message, signature } = body;
        const recovered = (0, ethers_1.verifyMessage)(message, signature);
        if (recovered.toLowerCase() !== address.toLowerCase()) {
            throw new common_1.BadRequestException('Invalid signature or address mismatch.');
        }
        const tx = await this.votingService.voteUser(candidateId);
        return { txHash: tx.hash };
    }
};
exports.VotingController = VotingController;
__decorate([
    (0, common_1.Get)('candidates'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VotingController.prototype, "getCandidates", null);
__decorate([
    (0, common_1.Get)('weight/:address'),
    __param(0, (0, common_1.Param)('address')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VotingController.prototype, "getVoteWeight", null);
__decorate([
    (0, common_1.Post)('vote'),
    __param(0, (0, common_1.Body)('candidateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VotingController.prototype, "vote", null);
__decorate([
    (0, common_1.Get)('winner'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VotingController.prototype, "getWinner", null);
__decorate([
    (0, common_1.Post)('vote'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [vote_dto_1.VoteDto]),
    __metadata("design:returntype", Promise)
], VotingController.prototype, "voteUser", null);
exports.VotingController = VotingController = VotingController_1 = __decorate([
    (0, common_1.Controller)('voting'),
    __metadata("design:paramtypes", [voting_service_1.VotingService])
], VotingController);
//# sourceMappingURL=voting.controller.js.map