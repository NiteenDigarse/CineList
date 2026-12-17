
const WATCHLIST_KEY = "cinelist_watchlist";
const USER_KEY = "cinelist_demo_user";

export function getWatchlist() {
    try {
        return JSON.parse(
            localStorage.getItem(WATCHLIST_KEY)
        ) || [];
    } catch {
        return [];
    }
}

export function saveWatchlist(watchlist) {
    localStorage.setItem(
        WATCHLIST_KEY,
        JSON.stringify(watchlist)
    );
}

export function getDemoUser() {
    try {
        return JSON.parse(
            localStorage.getItem(USER_KEY)
        );
    } catch {
        return null;
    }
}

export function saveDemoUser(user) {
    localStorage.setItem(
        USER_KEY,
        JSON.stringify(user)
    );
}

export function clearDemoUser() {
    localStorage.removeItem(USER_KEY);
}
