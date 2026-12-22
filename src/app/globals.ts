export const BASE_URL = "https://gtsplay.app";
export const API_VERSION = "/api/v1";

// Typy dla świata i scenariuszy
export interface World {
  id: string;
  name: string;
  description: string;
  image_url?: string;
}

export interface Scenario {
  id: string;
  title: string;
  world_id: string;
  content: string;
}

export const WORLDS: World[] = [
  {
    id: "fantasy",
    name: "Fantasy",
    description: "Świat fantasy - zostań małym postacią w interaktywnej historii z gigantami",
    image_url: "/images/worlds/fantasy.jpg"
  },
  {
    id: "modern",
    name: "Modern World",
    description: "Zwykły świat współczesny",
    image_url: "/images/worlds/modern.jpg"
  },
  {
    id: "anthropomorphic",
    name: "Anthropomorphic animals",
    description: "Świat zwierząt antropomorficznych",
    image_url: "/images/worlds/animals.jpg"
  }
];

export const PLANS = {
  standard: { price: 29, credits: 725, name: "Standard" },
  max: { price: 49, credits: 1421, name: "Max" },
  ultra: { price: 69, credits: 2139, name: "Ultra" },
  ultra_plus: { price: 99, credits: 3465, name: "Ultra Plus" }
};

export type PlanKey = keyof typeof PLANS;