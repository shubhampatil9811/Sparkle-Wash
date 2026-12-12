export type ServiceCategory = 'exterior' | 'interior' | 'full' | 'premium';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export interface WashService {
    id: number;
    name: string;
    description: string;
    price: number;
    durationMins: number;
    category: ServiceCategory;
    popular: boolean;
    features: string[];
}
export interface AddOn {
    id: number;
    name: string;
    price: number;
}
export interface User {
    id: number;
    name: string;
    email: string;
}
export interface Booking {
    id: number;
    userId: number;
    serviceId: number;
    serviceName: string;
    customerName: string;
    phone: string;
    email: string;
    carType: string;
    carNumber: string;
    date: string; // yyyy-mm-dd
    timeSlot: string;
    addOnIds: number[];
    notes: string;
    totalPrice: number;
    status: BookingStatus;
    createdAt: string; // ISO date-time
}
// A booking before the server gives it an id
export type NewBooking = Omit<Booking, 'id'>;