import { OnModuleInit } from '@nestjs/common';
export declare class CoreService implements OnModuleInit {
    private provider;
    private wallet;
    private contract;
    onModuleInit(): void;
    get(): Promise<number>;
    set(value: number): Promise<string>;
}
