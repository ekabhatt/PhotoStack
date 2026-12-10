// Lec-18 slide 14: the routing destination for the provider's API.
// It answers every /api/auth/... address (sign in, sign out, Google's callback).
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
