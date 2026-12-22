import type { BAR_STATUS } from "./constants";

export type BarStatus = (typeof BAR_STATUS)[keyof typeof BAR_STATUS];
