interface Scope {
    get(name: 'skills'): {
        registerProvider?: (factory: () => Provider) => unknown;
    } | undefined;
}
interface Provider {
    name: string;
    list(): Promise<readonly Candidate[]>;
    get(candidate: Candidate, options: {
        signal?: AbortSignal;
    }): Promise<Definition | undefined>;
}
interface Summary {
    name: string;
    provider: string;
    description: string;
    source: 'bundled';
    invocation: {
        modelInvocable: true;
        userInvocable: true;
    };
    resourceBase: {
        kind: 'directory';
        path: string;
    };
}
type Candidate = Summary & {
    rank: number;
    locator: string;
};
type Definition = Summary & {
    content: string;
};
interface Host {
    inject?: (names: string[], setup: (scope: Scope) => void) => unknown;
}
/** Expose only a routing summary until DSH requests the guide by name. */
export declare function apply(ctx: Host): void;
export {};
