(function () {
    "use strict";

    const config = window.ESTUDIPRO_AUTH_CONFIG;
    const PKCE_KEY = "estudipro.oauth.pkce";
    const STATE_KEY = "estudipro.oauth.state";
    const RETURN_PATH_KEY = "estudipro.oauth.returnPath";

    function bytesToBase64Url(bytes) {
        let binary = "";
        bytes.forEach(byte => {
            binary += String.fromCharCode(byte);
        });
        return btoa(binary)
            .replace(/\+/g, "-")
            .replace(/\//g, "_")
            .replace(/=+$/, "");
    }

    function generateRandomString(byteLength) {
        const bytes = new Uint8Array(byteLength);
        crypto.getRandomValues(bytes);
        return bytesToBase64Url(bytes);
    }

    async function generateCodeChallenge(verifier) {
        const digest = await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(verifier)
        );
        return bytesToBase64Url(new Uint8Array(digest));
    }

    async function resolveEndpoints() {
        const response = await fetch(config.discoveryUrl, {
            headers: { Accept: "application/json" }
        });
        if (!response.ok) {
            throw new Error("No s'ha pogut obtenir la configuració d'AuthIdenta.");
        }

        const discovery = await response.json();
        if (!discovery.authorization_endpoint || !discovery.token_endpoint) {
            throw new Error("La configuració d'AuthIdenta no inclou els endpoints OAuth.");
        }
        return discovery;
    }

    async function beginAuthorization() {
        const endpoints = await resolveEndpoints();
        const verifier = generateRandomString(32);
        const state = generateRandomString(32);
        const challenge = await generateCodeChallenge(verifier);
        const returnPath = window.location.pathname === "/auth/callback"
            ? getReturnPath()
            : /^\/en(?:\/|$)/i.test(window.location.pathname)
                ? "/EN/"
                : "/";

        sessionStorage.setItem(PKCE_KEY, verifier);
        sessionStorage.setItem(STATE_KEY, state);
        sessionStorage.setItem(RETURN_PATH_KEY, returnPath);

        const url = new URL(endpoints.authorization_endpoint);
        url.search = new URLSearchParams({
            response_type: "code",
            client_id: config.clientId,
            redirect_uri: config.redirectUri,
            scope: config.scopes.join(" "),
            state,
            code_challenge: challenge,
            code_challenge_method: "S256"
        }).toString();
        window.location.assign(url.toString());
    }

    async function exchangeCode(code) {
        const endpoints = await resolveEndpoints();
        const verifier = sessionStorage.getItem(PKCE_KEY);
        if (!verifier) {
            throw new Error("La verificació PKCE no està disponible.");
        }

        const response = await fetch(endpoints.token_endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                Accept: "application/json"
            },
            body: new URLSearchParams({
                grant_type: "authorization_code",
                code,
                client_id: config.clientId,
                redirect_uri: config.redirectUri,
                code_verifier: verifier
            })
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result || typeof result.access_token !== "string") {
            throw new Error("No s'ha pogut obtenir la sessió d'AuthIdenta.");
        }
        return { result, endpoints };
    }

    async function refreshSession(refreshToken) {
        const endpoints = await resolveEndpoints();
        const response = await fetch(endpoints.token_endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                Accept: "application/json"
            },
            body: new URLSearchParams({
                grant_type: "refresh_token",
                refresh_token: refreshToken,
                client_id: config.clientId
            })
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result || typeof result.access_token !== "string") {
            throw new Error("No s'ha pogut renovar la sessió.");
        }
        return result;
    }

    async function getSupabaseUser(accessToken) {
        const userUrl = new URL("/auth/v1/user", config.projectUrl);
        const response = await fetch(userUrl, {
            headers: {
                apikey: config.supabasePublicKey,
                Authorization: "Bearer " + accessToken,
                Accept: "application/json"
            }
        });
        const user = await response.json().catch(() => null);
        if (!response.ok || !user ||
            typeof user.id !== "string" ||
            !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(user.id)) {
            throw new Error("La sessió d'AuthIdenta no és vàlida.");
        }
        return user;
    }

    function validateState(receivedState) {
        const storedState = sessionStorage.getItem(STATE_KEY);
        return Boolean(storedState) &&
            typeof receivedState === "string" &&
            receivedState === storedState;
    }

    function getReturnPath() {
        return sessionStorage.getItem(RETURN_PATH_KEY) === "/EN/" ? "/EN/" : "/";
    }

    function clearPkceState(preserveReturnPath) {
        sessionStorage.removeItem(PKCE_KEY);
        sessionStorage.removeItem(STATE_KEY);
        if (!preserveReturnPath) sessionStorage.removeItem(RETURN_PATH_KEY);
    }

    async function logout(endpoints, session, destination) {
        if (endpoints && endpoints.revocation_endpoint && session) {
            try {
                const response = await fetch(endpoints.revocation_endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams({
                        token: session.refreshToken || session.accessToken,
                        client_id: config.clientId
                    })
                });
                if (!response.ok) {
                    console.warn("AuthIdenta no ha pogut revocar la sessió; la sessió local s'ha tancat.");
                }
            }
            catch {
                console.warn("No s'ha pogut contactar amb AuthIdenta per revocar la sessió; la sessió local s'ha tancat.");
            }
        }
        window.location.replace(destination === "/EN/" ? "/EN/" : "/");
    }

    window.EstudiProOAuth = {
        beginAuthorization,
        exchangeCode,
        refreshSession,
        getSupabaseUser,
        validateState,
        getReturnPath,
        clearPkceState,
        logout,
        resolveEndpoints
    };
})();
