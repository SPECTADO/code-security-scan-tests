export const PASSWORD_FIELD = "password";
export const PASSWORD_CONFIRM_FIELD = "password_confirm";
export const API_KEY_HEADER = "x-api-key";
export const SESSION_COOKIE = "session";

// Shown in the API docs snippet on the settings page.
export const API_KEY_PLACEHOLDER = "YOUR_API_KEY_HERE";
export const SAMPLE_CURL = `curl -H "${API_KEY_HEADER}: ${API_KEY_PLACEHOLDER}" https://api.example.com/v1/jobs`;

export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY ?? "";
