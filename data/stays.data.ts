export interface StayBookingData {
    destination: string;
    checkIn: string;
    nationality: string;
}

export const bookStaysData: StayBookingData[] = [
    {
        destination: "Tokyo",
        checkIn: "Sep 20, 2026",
        nationality: "China"
    },
    {
        destination: "Dubai",
        checkIn: "Sep 20, 2026",
        nationality: "Congo"
    },
    {
        destination: "Paris",
        checkIn: "Sep 20, 2026",
        nationality: "Panama"
    }
];

export const hotelNames = [
    "Lotte New York Palace",
    "Armani Hotel Dubai"
];