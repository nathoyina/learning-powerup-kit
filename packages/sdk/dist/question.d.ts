import type { PrimaryLevel } from "./types.js";
export interface PublicQuestion {
    id: string;
    topicId: string;
    level: PrimaryLevel;
    prompt: string;
    answerKind: string;
    hint?: string;
    choices?: string[];
}
//# sourceMappingURL=question.d.ts.map