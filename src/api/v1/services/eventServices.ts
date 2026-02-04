/**
 * Event Properties Interface
 */
export interface EventsProperties {
    id: number;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
}

/**
 * Event List
 */
export const eventList: EventsProperties[] = [
    {
        id: 1,
        name: "Tech Conference 2025",
        date: "	2025-03-15T09:00:00.000Z",
        capacity: 200,
        registrationCount: 185
    },
    {
        id: 2,
        name: "Startup Pitch Night",
        date: "2025-02-20T18:00:00.000Z",
        capacity: 50,
        registrationCount: 12
    },
    {
        id: 3,
        name: "Web Dev Workshop",
        date: "2025-02-10T10:00:00.000Z",
        capacity: 30,
        registrationCount: 30
    }
]


export const getAllEvents = (): EventsProperties[] => {
    return eventList;
};

export const getEvent = (id: number): EventsProperties | null => {
    return eventList.find(event => event.id === id) || null;
};

export const calculatePopularity = (eventId: number): string | null => {
    const event = eventList.find(events => events.id === eventId);
    
    if (!event) {
        return null;
    }

    const popularityScore = (event.registrationCount / event.capacity) * 100;
    let popularityTier;

    switch (true) {
        case (popularityScore >= 90):            
            popularityTier = "Hot";
        case (popularityScore >= 89):            
            popularityTier = "Popular";   
        case (popularityScore >= 69):            
            popularityTier = "Moderate";   
        case (popularityScore >= 49):            
            popularityTier = "Building";   
        case (popularityScore < 25):            
            popularityTier = "New";       
        default:
            break;
    }
    return event.name + " Popularity Score: " + popularityScore.toFixed(1) + "%" + " Popularity Tier: " + popularityTier;
};

// export const createEvent = (event: string): string => {
//     // Logic to add a new event to the database
//     return "Event added";
// };

// export const updateItem = (id: number, item: string): string => {
//     // Logic to update an event in the database
//     return "Event updated";
// };

// export const deleteItem = (id: number): string => {
//     // Logic to delete an event from the database
//     return "Event deleted";
// };