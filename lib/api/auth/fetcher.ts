import { userResponseSchema } from "./schemas";


/**
 * Log in the user based on the provided credentials.
 * 
 * Sets api cookies in the backend.
 * 
 * @param email (string) The users email
 * @param password (string) The users password
 * @returns 
 */
export async function login(email: string, password: string) {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.detail ?? "Failed to login");
    }

    return response.json();
}


/**
 * Refresh the user's access token using the refresh token cookie.
 *
 * Sets a new access cookie in the backend.
 *
 * @returns
 */
export async function refresh() {
    const response = await fetch("/api/auth/refresh", {
        method: "POST",
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.detail ?? "Failed to refresh session");
    }

    return response.json();
}


/**
 * Log out the current user.
 *
 * Deletes the refresh token and clears api cookies in the backend.
 *
 * @returns
 */
export async function logout() {
    const response = await fetch("/api/auth/logout", {
        method: "POST",
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.detail ?? "Failed to logout");
    }

    return response.json();
}


/**
 * Get the currently authenticated user's information.
 *
 * Reads the access cookie set by the backend.
 *
 * @returns The user's id and email
 * @throws If the request fails or the response doesn't match the schema
 */
export async function getCurrentUser() {
    const response = await fetch("/api/auth/me");

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.detail ?? "Failed to get current user");
    }

    return userResponseSchema.parse(await response.json());
}