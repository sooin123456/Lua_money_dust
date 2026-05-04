import "react-router";

declare module "react-router" {
  interface Register {
    params: Params;
  }
}

type Params = {
  "/": {};
  "/robots.txt": {};
  "/sitemap.xml": {};
  "/debug/sentry": {};
  "/debug/analytics": {};
  "/api/settings/theme": {};
  "/api/settings/locale": {};
  "/api/users": {};
  "/api/users/password": {};
  "/api/users/email": {};
  "/api/users/profile": {};
  "/api/users/providers": {};
  "/api/users/providers/:provider": {
    "provider": string;
  };
  "/api/cron/mailer": {};
  "/api/blog/og": {};
  "/auth/confirm": {};
  "/error": {};
  "/login": {};
  "/join": {};
  "/auth/api/resend": {};
  "/auth/forgot-password/reset": {};
  "/auth/magic-link": {};
  "/auth/otp/start": {};
  "/auth/otp/complete": {};
  "/auth/social/start/:provider": {
    "provider": string;
  };
  "/auth/social/complete/:provider": {
    "provider": string;
  };
  "/contact": {};
  "/payments/checkout": {};
  "/payments/success": {};
  "/payments/failure": {};
  "/dashboard": {};
  "/dashboard/payments": {};
  "/account/edit": {};
  "/legal/:slug": {
    "slug": string;
  };
  "/blog": {};
  "/blog/:slug": {
    "slug": string;
  };
};