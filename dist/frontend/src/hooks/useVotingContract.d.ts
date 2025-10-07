export declare function useVotingContract(): {
    provider: any;
    signer: any;
    contract: any;
    account: string;
    connectWallet: () => Promise<void>;
};
