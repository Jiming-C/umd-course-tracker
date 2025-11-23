export interface Section {
    id: string;
    instructor: string;
    totalSeats: number;
    openSeats: number;
    waitlist: number;
    days: string;
    startTime: string;
    endTime: string;
    location: string;
}

export interface Course {
    id: string;
    title: string;
    credits: string;
    sections: Section[];
}
