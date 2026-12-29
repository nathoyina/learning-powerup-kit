import type { PrimaryLevel, Topic } from "./types.js";
export declare const LEVELS: PrimaryLevel[];
export declare const LEVEL_LABELS: Record<PrimaryLevel, string>;
/**
 * Topics follow the Singapore MOE Primary Mathematics Syllabus (2021),
 * focusing on Number and Algebra skills that work well as quick in-game questions.
 */
export declare const TOPICS: Topic[];
export declare function getTopic(id: string): Topic | undefined;
export declare function topicsForLevel(level: PrimaryLevel): Topic[];
export declare function listSyllabus(): Record<PrimaryLevel, Topic[]>;
export declare function resolveTopics(options: {
    topicId?: string;
    level?: PrimaryLevel;
    topics?: string[];
}): Topic[];
//# sourceMappingURL=syllabus.d.ts.map