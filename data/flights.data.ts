export type TripType = 'One Way' | 'Round Trip' | 'Multi-City';
export type FlightClass = 'Economy' | 'Economy Premium' | 'Business' | 'First Class';

export interface FlightData {
    tripType: TripType;
    flightClass: FlightClass;
    departureCity: string;
    arrivalCity: string;
    departureDate: string;
}

export const flightData: FlightData[] = [
    {
        tripType: "One Way",
        flightClass: "Economy",
        departureCity: "Beijing, China",
        arrivalCity: "London, England, United Kingdom",
        departureDate: "Sep 20, 2026"  
    },
    {
        tripType: "Round Trip",
        flightClass: "First Class",
        departureCity: "New York, United States",
        arrivalCity: "Newark, New Jersey, United States",
        departureDate: "Apr 30, 2026"  
    }
];