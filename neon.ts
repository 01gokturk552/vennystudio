import { defineConfig } from "@neon/config";

export default defineConfig({
  // Auth will be added for admin panel authentication
  auth: true,
  
  // Configure Object Storage for media uploads
  preview: {
    buckets: {
      media: {},
    },
  },
});
