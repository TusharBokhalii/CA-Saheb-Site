/** Publish metric values only after firm confirmation. Null values remain hidden. */
export const firmMetrics = [
  { label: "Years of Experience", value: null, verified: false },
  { label: "Clients Served", value: null, verified: false },
  { label: "Projects Completed", value: null, verified: false },
  { label: "Client Satisfaction", value: null, verified: false },
] as const;
