import { CoreService } from './core.service';
export declare class CoreController {
    private readonly coreService;
    constructor(coreService: CoreService);
    getValue(): Promise<{
        value: number;
    }>;
    setValue(value: string): Promise<{
        txHash: string;
    }>;
}
