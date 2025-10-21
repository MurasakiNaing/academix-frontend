import { TimetablePeriodDto } from "../output/response-dto";

export interface TimeRange {
    startTime: string,
    endTime: string
}

export interface TimetableCell {
    day: string;
    time: string;
    hasPeriod: boolean;
    period: TimetablePeriodDto | null
}