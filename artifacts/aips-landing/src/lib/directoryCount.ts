// The size of the AI Directory (/ai-tools), read from the exported directory data.
// Importing only this one field keeps the homepage bundle small: the full directory
// helpers in aiDirectory.ts also load the shop catalog and are not needed here.
// The number is never typed by hand, so it follows every directory export.
import { toolCount } from "../../data/ai-directory/meta.json";

export const DIRECTORY_TOOL_COUNT: number = toolCount;
