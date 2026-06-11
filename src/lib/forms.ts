/** Shared endpoint for contact / lead forms. Prefer NEXT_PUBLIC_FORM_WEBHOOK in production. */
export const FORM_WEBHOOK =
  process.env.NEXT_PUBLIC_FORM_WEBHOOK ??
  "https://discord.com/api/webhooks/1483444509701312702/afWgKANTwGJckkDWA5k0ka9qUjDy7_tIavZ9nARFAlDfp-9CrzG0-oe36z4AGP6yCsjz";
