"use client";

import { useEffect, useState } from "react";
import { login as loginRequest } from "../../../../lib/api/auth/fetcher";


/**
 * Where to send the user after signing in.
 *
 * The gateway adds ?next=<original url> when it redirects here. It is only
 * followed if it stays on this site, otherwise the user goes to the suite.
 *
 * @returns The url to navigate to
 */
function destinationAfterLogin() {
    const { protocol, host, search } = window.location;
    const rootHost = host.replace(/^auth\./, "");
    const fallback = `${protocol}//suite.${rootHost}`;
    const next = new URLSearchParams(search).get("next");

    if (!next) {
        return fallback;
    }

    try {
        const url = new URL(next);
        const isWeb = url.protocol === "https:" || url.protocol === "http:";
        const isOurs = url.host === rootHost || url.host.endsWith(`.${rootHost}`);

        return isWeb && isOurs ? url.href : fallback;
    } catch {
        return fallback;
    }
}


/**
 * Log in through the auth api and track the request's state.
 *
 * `loading` stays true after a successful login while the browser navigates.
 *
 * @returns The login function, loading flag and error message
 */
export function useLogin() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Reset if the browser restores this page from its back/forward cache.
    useEffect(() => {
        const reset = (event: PageTransitionEvent) => {
            if (event.persisted) {
                setLoading(false);
            }
        };

        window.addEventListener("pageshow", reset);
        return () => window.removeEventListener("pageshow", reset);
    }, []);

    async function login(email: string, password: string) {
        setLoading(true);
        setError(null);

        try {
            await loginRequest(email, password);
            window.location.assign(destinationAfterLogin());
        } catch (err) {
            // fetch throws a TypeError when the server can't be reached.
            setError(
                err instanceof Error && !(err instanceof TypeError)
                    ? err.message
                    : "Could not reach the server. Try again."
            );
            setLoading(false);
        }
    }

    return { login, loading, error };
}
