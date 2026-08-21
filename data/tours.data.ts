// 定义 Duration 的枚举类型
export type TourDuration = 
    | 'Any Duration' 
    | '1 Day' 
    | '2-3 Days' 
    | '4-7 Days' 
    | '1-2 Weeks' 
    | '15+ Days';

// 定义 TourType 的枚举类型
export type TourType = 
    | 'Any Type' 
    | 'Cultural' 
    | 'Adventure' 
    | 'Wildlife' 
    | 'City Tours' 
    | 'Beach'
    | 'Historical'
    | 'Food & Drink';


export interface TourSearchData {
    city: string;
    startDate: string;
    tourType: TourType;
    duration: TourDuration;
}

export const tourData: TourSearchData[] = [
    {
        city: 'Dubai',
        startDate: 'Aug 29, 2026',
        tourType: 'Adventure',
        duration: '15+ Days'
    },
    {
        city: 'New York',
        startDate: 'Sep 29, 2026',
        tourType: 'Food & Drink',
        duration: '4-7 Days'
    }
]
