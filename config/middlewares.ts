import type { Core } from "@strapi/strapi"

const config: Core.Config.Middlewares = [
  "strapi::logger",
  "strapi::errors",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "connect-src": ["'self'", "https:"],
          // "img-src": ["'self'", "data:", "blob:", "*.digitaloceanspaces.com"],
          // "media-src": ["'self'", "data:", "blob:", "*.digitaloceanspaces.com"],
          "img-src": [
            "'self'",
            "data:",
            "blob:",
            "market-assets.strapi.io",
            "foststorage.s3.eu-west-par.io.cloud.ovh.net",
            "*.digitaloceanspaces.com",
          ],
          "media-src": [
            "'self'",
            "data:",
            "blob:",
            "market-assets.strapi.io",
            "foststorage.s3.eu-west-par.io.cloud.ovh.net",
            "*.digitaloceanspaces.com",
          ],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
]

export default config
