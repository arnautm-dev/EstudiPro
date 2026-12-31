(function () {
    "use strict";

    const returnPath = "/";
    let messages = getMessages();

    const screen = document.getElementById("authScreen");
    const loading = document.getElementById("authLoading");
    const loginPanel = document.getElementById("authLogin");
    const loginButton = document.getElementById("authLoginButton");
    const errorPanel = document.getElementById("authError");
    const retryButton = document.getElementById("authRetryButton");
    const accountButton = document.getElementById("authAccountButton");
    const accountDialog = document.getElementById("accountDialog");
    const accountLogoutButton = document.getElementById("accountLogoutButton");
    const app = document.getElementById("app");
    let activeSession = null;
    let activeEndpoints = null;
    let refreshPromise = null;

    function getMessages() {
        const translate = window.EstudiProI18n.translate;
        return {
            checking: translate("auth.checking"),
            title: translate("auth.title"),
            description: translate("auth.description"),
            login: translate("auth.login"),
            signIn: translate("auth.signIn"),
            continueWithoutSigningIn: translate("auth.continueWithoutSigningIn"),
            retry: translate("auth.retry"),
            logout: translate("auth.logout"),
            account: translate("auth.account"),
            accountLink: translate("auth.accountLink"),
            close: translate("auth.close"),
            fullName: translate("auth.fullName"),
            username: translate("auth.username"),
            email: translate("auth.email"),
            notProvided: translate("auth.notProvided"),
            provider: translate("auth.provider"),
            error: translate("auth.error"),
            cancelled: translate("auth.cancelled"),
            security: translate("auth.security")
        };
    }

    function applyAuthTranslations() {
        document.getElementById("authTitle").textContent = messages.title;
        document.getElementById("authDescription").textContent = messages.description;
        document.getElementById("authLoadingText").textContent = messages.checking;
        document.getElementById("authProvider").textContent = messages.provider;
        document.getElementById("authContinueButton").textContent = messages.continueWithoutSigningIn;
        loginButton.textContent = messages.login;
        retryButton.textContent = messages.retry;
        document.getElementById("accountDialogTitle").textContent = messages.account;
        document.getElementById("accountCloseButton").textContent = messages.close;
        document.getElementById("authIdentaAccountLink").textContent = messages.accountLink;
        document.querySelectorAll("[data-profile-label]").forEach(element => {
            const label = messages[element.dataset.profileLabel];
            if (label) element.textContent = label;
        });
        accountLogoutButton.textContent = messages.logout;
        updateAccountButton();
    }

    function notifyAuthChanged(session) {
        window.dispatchEvent(new CustomEvent("estudipro-auth-changed", {
            detail: { session: session || null }
        }));
        if (window.EstudiProHistorySync) {
            window.EstudiProHistorySync.setSession(session || null);
            if (!session) {
                window.EstudiProHistorySync.clearView();
            }
        }
    }

    function setLoading() {
        screen.hidden = false;
        loading.hidden = false;
        loginPanel.hidden = true;
    }

    function showLogin(message) {
        screen.hidden = false;
        loading.hidden = true;
        loginPanel.hidden = false;
        errorPanel.hidden = !message;
        retryButton.hidden = !message;
        errorPanel.textContent = message || "";
        loginButton.hidden = Boolean(message);
    }

    function updateAccountButton() {
        const label = activeSession && activeSession.user ? messages.account : messages.signIn;
        accountButton.hidden = false;
        accountButton.setAttribute("aria-label", label);
        accountButton.title = label;
    }

    function showApp() {
        screen.hidden = true;
        app.hidden = false;
        updateAccountButton();
    }

    function displayValue(value) {
        if (typeof value !== "string" || !value.trim()) return messages.notProvided;
        return value.trim();
    }

    function renderAccount(user) {
        const metadata = user.user_metadata || {};
        const fullName = metadata.full_name || metadata.name || user.name || user.full_name;
        const username = metadata.username || user.username;
        const values = {
            "profile-full-name": displayValue(fullName),
            "profile-username": displayValue(username),
            "profile-email": displayValue(user.email)
        };
        Object.entries(values).forEach(([id, value]) => {
            document.getElementById(id).textContent = value;
        });
    }

    function openAccountOrLogin() {
        if (!activeSession || !activeSession.user) {
            showLogin();
            return;
        }
        renderAccount(activeSession.user);
        accountDialog.showModal();
    }

    function isCallback() {
        return window.location.pathname === "/auth/callback";
    }

    function cleanCallbackUrl() {
        history.replaceState({}, "", "/auth/callback");
    }

    async function handleCallback() {
        setLoading();
        const params = new URLSearchParams(window.location.search);
        if (!EstudiProOAuth.validateState(params.get("state"))) {
            EstudiProOAuth.clearPkceState(true);
            cleanCallbackUrl();
            showLogin(messages.security);
            return;
        }

        if (params.has("error")) {
            EstudiProOAuth.clearPkceState(true);
            cleanCallbackUrl();
            showLogin(params.get("error") === "access_denied" ? messages.cancelled : messages.error);
            return;
        }

        const code = params.get("code");
        if (!code) {
            EstudiProOAuth.clearPkceState(true);
            cleanCallbackUrl();
            showLogin(messages.error);
            return;
        }

        try {
            const exchanged = await EstudiProOAuth.exchangeCode(code);
            const user = await EstudiProOAuth.getSupabaseUser(exchanged.result.access_token);
            EstudiProSession.save(exchanged.result, user);
            activeEndpoints = exchanged.endpoints;
            const destination = EstudiProOAuth.getReturnPath();
            EstudiProOAuth.clearPkceState();
            window.location.replace(destination);
        }
        catch (error) {
            console.error("AuthIdenta callback failed:", error);
            EstudiProOAuth.clearPkceState(true);
            cleanCallbackUrl();
            showLogin(messages.error);
        }
    }

    async function refreshActiveSession() {
        if (refreshPromise) return refreshPromise;
        if (!activeSession || !activeSession.refreshToken) {
            EstudiProSession.clear();
            activeSession = null;
            showApp();
            throw new Error("No refresh token is available.");
        }

        refreshPromise = (async () => {
            try {
                const result = await EstudiProOAuth.refreshSession(activeSession.refreshToken);
                const user = await EstudiProOAuth.getSupabaseUser(result.access_token);
                if (user.id !== activeSession.user.id) {
                    throw new Error("The authenticated user changed.");
                }
                activeSession = EstudiProSession.save(
                    result,
                    user,
                    activeSession.refreshToken,
                    activeSession.expiresAt
                );
                notifyAuthChanged(activeSession);
                EstudiProSession.scheduleRefresh(activeSession, () => {
                    refreshActiveSession().catch(error => {
                        console.error("EstudiPro session refresh failed:", error);
                    });
                });
                return activeSession;
            }
            catch (error) {
                EstudiProSession.clear();
                activeSession = null;
                notifyAuthChanged(null);
                console.error("EstudiPro session refresh failed:", error);
                showApp();
                throw error;
            }
            finally {
                refreshPromise = null;
            }
        })();
        return refreshPromise;
    }

    async function startLogin() {
        setLoading();
        loginButton.disabled = true;
        retryButton.disabled = true;
        try {
            await EstudiProOAuth.beginAuthorization();
        }
        catch (error) {
            console.error("Could not start AuthIdenta authorization:", error);
            loginButton.disabled = false;
            retryButton.disabled = false;
            showLogin(messages.error);
        }
    }

    async function signOut() {
        const session = activeSession;
        const endpoints = activeEndpoints;
        EstudiProSession.clear();
        EstudiProOAuth.clearPkceState();
        activeSession = null;
        activeEndpoints = null;
        notifyAuthChanged(null);
        accountLogoutButton.disabled = true;
        try {
            await EstudiProOAuth.logout(endpoints, session);
        }
        catch (error) {
            console.error("Could not complete AuthIdenta logout:", error);
            window.location.replace(returnPath);
        }
    }

    async function start() {
        applyAuthTranslations();
        window.addEventListener("estudipro-language-changed", () => {
            messages = getMessages();
            applyAuthTranslations();
        });
        loginButton.addEventListener("click", startLogin);
        retryButton.addEventListener("click", startLogin);
        accountButton.addEventListener("click", openAccountOrLogin);
        document.getElementById("authContinueButton").addEventListener("click", showApp);
        document.getElementById("accountCloseButton").addEventListener("click", () => {
            accountDialog.close();
        });
        accountLogoutButton.addEventListener("click", signOut);

        if (isCallback()) {
            await handleCallback();
            return;
        }

        const shouldOpenAccount = new URLSearchParams(window.location.search).get("account") === "1";
        if (shouldOpenAccount) {
            const url = new URL(window.location.href);
            url.searchParams.delete("account");
            history.replaceState({}, "", url.pathname + url.search + url.hash);
        }

        activeSession = EstudiProSession.load();
        showApp();
        if (!activeSession) {
            if (shouldOpenAccount) showLogin();
            return;
        }

        try {
            activeEndpoints = await EstudiProOAuth.resolveEndpoints();
            if (EstudiProSession.isExpired(activeSession)) {
                await refreshActiveSession();
            }
            else {
                const user = await EstudiProOAuth.getSupabaseUser(activeSession.accessToken);
                if (user.id !== activeSession.user.id) {
                    throw new Error("The authenticated user changed.");
                }
                activeSession.user = user;
                activeSession = EstudiProSession.save({
                    access_token: activeSession.accessToken,
                    refresh_token: activeSession.refreshToken,
                    expires_in: activeSession.expiresAt
                        ? Math.max(0, Math.round((activeSession.expiresAt - Date.now()) / 1000))
                        : undefined
                }, user, activeSession.refreshToken, activeSession.expiresAt);
                EstudiProSession.scheduleRefresh(activeSession, () => {
                    refreshActiveSession().catch(error => {
                        console.error("EstudiPro session refresh failed:", error);
                    });
                });
            }
            notifyAuthChanged(activeSession);
            if (window.EstudiProHistorySync) {
                EstudiProHistorySync.initialize(activeSession).catch(error => {
                    console.error("Could not synchronise EstudiPro history:", error);
                });
            }
            showApp();
            if (shouldOpenAccount) openAccountOrLogin();
        }
        catch (error) {
            console.error("Could not validate EstudiPro session:", error);
            EstudiProSession.clear();
            activeSession = null;
            showApp();
            if (shouldOpenAccount) showLogin();
        }
    }

    start();
})();
