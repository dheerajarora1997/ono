export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export const impactStats: Stat[] = [
  { label: "Volunteers", value: 18500, suffix: "+", icon: "Users" },
  { label: "Campaigns", value: 300, suffix: "+", icon: "Flag" },
  { label: "Cities", value: 40, suffix: "+", icon: "MapPin" },
  { label: "Lives Impacted", value: 150000, suffix: "+", icon: "Heart" },
  { label: "Trees Planted", value: 25000, suffix: "+", icon: "TreePine" },
  { label: "Blood Donors", value: 5200, suffix: "+", icon: "Droplets" },
];
