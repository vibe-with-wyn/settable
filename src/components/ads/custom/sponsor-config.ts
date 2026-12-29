export interface Sponsor {
  id: string;
  name: string;
  descriptionKey: string;
  logoUrl: string;
  websiteUrl: string;
  position: "left" | "right";
  badge?: string;
}

export const sponsors: Sponsor[] = [];

export const audienceStats = {
  monthlyVisitors: "",
  pageViews: "",
  activeUsers: "",
};

export function getSidebarSlots(_position: "left" | "right"): Sponsor[] {
  return [];
}

export function getAllSlots(): Sponsor[] {
  return [];
}
