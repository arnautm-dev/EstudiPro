(function () {
    "use strict";

    const LS_HISTORY_KEY = "estudi_history_v1";
    const MIGRATION_KEY = "estudipro_history_migrated_v1";
    let activeSession = null;
    let syncQueue = Promise.resolve();

    function isUuid(value) {
        return typeof value === "string" &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
    }

    function loadLocalHistory() {
        try {
            const value = JSON.parse(localStorage.getItem(LS_HISTORY_KEY) || "[]");
            return Array.isArray(value) ? value : [];
        }
        catch {
            return [];
        }
    }

    function saveLocalHistory(history) {
        localStorage.setItem(LS_HISTORY_KEY, JSON.stringify(history));
        window.dispatchEvent(new CustomEvent("estudipro-history-changed"));
    }

    function sessionKey(item) {
        const name = typeof item.methodText === "string" ? item.methodText : "";
        const duration = Math.max(0, Math.floor(Number(item.duration) || 0));
        return name + "|" + duration;
    }

    function remoteKey(item) {
        const name = typeof item.nom === "string" ? item.nom : "";
        const duration = Math.max(0, Math.floor(Number(item.temps) || 0));
        return name + "|" + duration;
    }

    function normalizeRemoteHistory(value) {
        if (!Array.isArray(value)) return [];
        return value
            .filter(item => item && typeof item.nom === "string")
            .map(item => ({
                nom: item.nom,
                temps: Math.max(0, Math.floor(Number(item.temps) || 0))
            }));
    }

    function remoteToLocal(remoteHistory) {
        return remoteHistory.map(item => ({
            methodText: item.nom,
            start: null,
            duration: item.temps,
            leftApp: false
        }));
    }

    function localToRemote(localHistory) {
        return localHistory
            .filter(item => item && typeof item.methodText === "string")
            .map(item => ({
                nom: item.methodText,
                temps: Math.max(0, Math.floor(Number(item.duration) || 0))
            }));
    }

    function getSession() {
        if (activeSession && activeSession.accessToken && activeSession.user &&
            isUuid(activeSession.user.id)) {
            return activeSession;
        }
        if (window.EstudiProSession) {
            const stored = window.EstudiProSession.load();
            if (stored && stored.accessToken && stored.user && isUuid(stored.user.id)) {
                return stored;
            }
        }
        return null;
    }

    function restHeaders(session) {
        const config = window.ESTUDIPRO_AUTH_CONFIG;
        return {
            apikey: config.supabasePublicKey,
            Authorization: "Bearer " + session.accessToken,
            "Content-Type": "application/json",
            Accept: "application/json"
        };
    }

    async function fetchRemote() {
        const session = getSession();
        if (!session) return null;
        const config = window.ESTUDIPRO_AUTH_CONFIG;
        const url = new URL("/rest/v1/estudipro_history", config.projectUrl);
        url.searchParams.set("select", "historial");
        url.searchParams.set("user_id", "eq." + session.user.id);
        url.searchParams.set("limit", "1");
        const response = await fetch(url, { headers: restHeaders(session) });
        if (!response.ok) {
            const details = await response.text().catch(() => "");
            throw new Error("No s'ha pogut recuperar l'historial del nuvol." + (details ? " " + details : ""));
        }
        const rows = await response.json();
        if (!Array.isArray(rows) || !rows.length) return [];
        return normalizeRemoteHistory(rows[0].historial);
    }

    async function upsertRemote(history) {
        const session = getSession();
        if (!session) return false;
        const config = window.ESTUDIPRO_AUTH_CONFIG;
        const url = new URL("/rest/v1/estudipro_history", config.projectUrl);
        const response = await fetch(url, {
            method: "POST",
            headers: {
                ...restHeaders(session),
                Prefer: "resolution=merge-duplicates,return=minimal"
            },
            body: JSON.stringify([{
                user_id: session.user.id,
                historial: normalizeRemoteHistory(history)
            }])
        });
        if (!response.ok) {
            const details = await response.text().catch(() => "");
            throw new Error("No s'ha pogut desar l'historial al nuvol." + (details ? " " + details : ""));
        }
        return true;
    }

    async function reconcile() {
        const remote = await fetchRemote();
        if (remote === null) return;
        const local = loadLocalHistory();
        let reconciledRemote;

        if (remote.length === 0) {
            reconciledRemote = localToRemote(local);
            if (reconciledRemote.length) await upsertRemote(reconciledRemote);
            localStorage.setItem(MIGRATION_KEY, "1");
            saveLocalHistory(local);
            return;
        }

        const remoteKeys = new Set(remote.map(remoteKey));
        const matchingLocalByKey = new Map();
        local.forEach(item => {
            const key = sessionKey(item);
            if (!matchingLocalByKey.has(key)) matchingLocalByKey.set(key, item);
        });
        const uniqueLocal = [];
        local.forEach(item => {
            const key = sessionKey(item);
            if (!remoteKeys.has(key)) {
                uniqueLocal.push(item);
                remoteKeys.add(key);
            }
        });

        reconciledRemote = remote.concat(localToRemote(uniqueLocal));
        if (uniqueLocal.length) await upsertRemote(reconciledRemote);

        const reconciledLocal = remote.map(item => matchingLocalByKey.get(remoteKey(item)) || {
            methodText: item.nom,
            start: null,
            duration: item.temps,
            leftApp: false
        }).concat(uniqueLocal);
        saveLocalHistory(reconciledLocal);
        localStorage.setItem(MIGRATION_KEY, "1");
    }

    function queueSync(operation) {
        syncQueue = syncQueue.then(operation).catch(error => {
            console.error("EstudiPro history cloud sync failed:", error);
        });
        return syncQueue;
    }

    window.EstudiProHistorySync = {
        setSession(session) {
            activeSession = session;
        },
        async initialize(session) {
            activeSession = session;
            await queueSync(reconcile);
        },
        async addSession(name, durationSeconds) {
            return queueSync(async () => {
                if (!getSession()) return;
                const remote = await fetchRemote();
                if (remote === null) return;
                remote.push({
                    nom: String(name || "Sessio").trim() || "Sessio",
                    temps: Math.max(0, Math.floor(Number(durationSeconds) || 0))
                });
                await upsertRemote(remote);
            });
        },
        async clear() {
            return queueSync(async () => {
                if (!getSession()) return;
                await upsertRemote([]);
            });
        }
    };

    window.addEventListener("estudipro-auth-changed", event => {
        activeSession = event.detail && event.detail.session
            ? event.detail.session
            : null;
    });
})();
