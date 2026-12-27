import * as React from 'react';
import { type Compatibility, type Part } from '../../core/harmony/compatibility.ts';
export declare const names: Record<Part, [string, string]>;
export declare function CompatibilityView({ config, children }: {
    config: Compatibility;
    children?: React.ReactNode;
}): React.ReactElement;
