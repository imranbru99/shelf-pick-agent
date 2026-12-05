export const RIVER_TAG = "rivers";
export const DESERT_TAG = "deserts";

export const RIVER_SPINES = [
  { title: "Millrace Letters", author: "Hester Quill", tag: RIVER_TAG },
  { title: "The Ferry Bell of Southbend", author: "Jonas Hale", tag: RIVER_TAG },
] as const;

export const DESERT_SPINE = {
  title: "Salt Pan Almanac",
  author: "Mira Cobb",
  tag: DESERT_TAG,
} as const;

export const SAMPLE_SPINES = [...RIVER_SPINES, DESERT_SPINE];

export const RIVER_ORDER = ["Millrace Letters", "The Ferry Bell of Southbend"] as const;
