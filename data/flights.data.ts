export type TripType = 'One Way' | 'Round Trip' | 'Multi-City';
export type FlightClass = 'Economy' | 'Economy Premium' | 'Business' | 'First Class';

export interface FlightData {
    tripType: TripType;
    flightClass: FlightClass;
    departurePort: string;
    departureIATA: string;
    arrivalPort: string;
    arrivalIATA: string;
    departureDate: string;
}

export const flightData: FlightData[] = [
    {
        tripType: "One Way",
        flightClass: "Economy",
        departurePort: "Beijing Capital International Airport",
        departureIATA: "PEK",
        arrivalPort: "London Heathrow Airport",
        arrivalIATA: "LHR",
        departureDate: "Sep 20, 2026"  
    },
    {
        tripType: "Round Trip",
        flightClass: "First Class",
        departurePort: "John F. Kennedy International Airport",
        departureIATA: "JFK",
        arrivalPort: "Atlantic City International Airport",
        arrivalIATA: "ACY",
        departureDate: "Apr 30, 2026"  
    }
];