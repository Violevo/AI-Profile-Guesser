export interface Experience {
    title: string;
    company: string;
    start_date: string | null;
    end_date: string | null;
    description: string | null;
}

export interface Education {
    school: string | null;
    degree: string | null;
    start_date: string | null;
    end_date: string | null;
}

export interface Profile {
    name: string;
    headline: string;
    location: string;
    about: string;
    experience: Experience[];
    education: Education[];
}

export interface GameState {
    type: "ai" | "real";
    profile: Profile;
}

const API_BASE = "";

export async function fetchNewGame(): Promise<GameState> {
    const response = await fetch(`${API_BASE}/api/new-game`);
    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }
    return response.json();
}

export function getImageUrl(): string {
    return `${API_BASE}/api/image?t=${Date.now()}`;
}
