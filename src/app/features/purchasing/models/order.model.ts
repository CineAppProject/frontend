import { Movie } from '../../movies/models/movie.model';

export interface Ticket {
    ticketId: number;
    movie: Movie;
}

export interface Order {
    orderId: number;
    paymentMethod: string;
    tickets: Ticket[];
    userId?: number;
}
