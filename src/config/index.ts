const excludedViewIps = (process.env.VIEW_TRACKING_EXCLUDED_IPS || "")
  .split(",")
  .map((ipAddress) => ipAddress.trim())
  .filter(Boolean);

export const config = {
  mongoDB: {
    uri: process.env.MONGODB_URI?.trim(),
  },
  nodeEnv: process.env.NODE_ENV || "development",
  viewTracking: {
    excludedIps: excludedViewIps,
  },
};

// Optional: Freeze the config object to prevent modification
Object.freeze(config);
