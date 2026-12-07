export default ({ env }) => {
  return {
    // ...
    upload: {
      config: {
        provider: "aws-s3",
        providerOptions: {
          baseUrl: env("OVH_BASE_URL"),
          rootPath: "fost-media",
          s3Options: {
            credentials: {
              accessKeyId: env("OVH_ACCESS_KEY"),
              secretAccessKey: env("OVH_SECRET_KEY"),
            },
            endpoint: env("OVH_ENDPOINT"),
            region: env("OVH_REGION"),
            params: {
              Bucket: env("OVH_BUCKET"),
              ACL: "public-read",
            },
          },
        },
        actionOptions: { upload: {}, uploadStream: {}, delete: {} },
      },
    },
    email: {
      config: {
        provider: "nodemailer",
        providerOptions: {
          host: env("SMTP_HOST", "smtp.gmail.com"),
          port: env.int("SMTP_PORT", 465),

          secure: env.int("SMTP_PORT", 465) === 465,
          // Force IPv4: nodemailer 10 tries IPv6 first, and Gmail rejects
          // logins (535) from this server's IPv6 address
          localAddress: "0.0.0.0",
          auth: {
            user: env("SMTP_USERNAME"),

            pass: env("SMTP_PASSWORD") || "",
          },
        },
        settings: {
          defaultFrom: "mark@platformable.com",
          defaultReplyTo: "mark@platformable.com",
        },
      },
    },
    // ...
  }
}
