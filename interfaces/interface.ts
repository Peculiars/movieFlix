export interface Movies {
    id: number;
    poster_path: string;
    title: string;
    adult: boolean;
    backdrop_path: string;
    original_language: string;
    original_title: string;
    genre_ids: number[];
    overview: string;
    vote_average: number;
    release_date: string;
    popularity: number;
    vote_count: number;
    video: boolean;
}