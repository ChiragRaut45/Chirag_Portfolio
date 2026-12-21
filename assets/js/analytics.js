const GA_ID = "G-ZRHXXZQMLY";
const CONSENT_KEY = "portfolio_analytics_consent";

let analyticsStarted = false;

function startAnalytics() {
    if (analyticsStarted) return;

    analyticsStarted = true;

    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
    });

    gtag("consent", "update", {
        analytics_storage: "granted"
    });

    gtag("js", new Date());

    gtag("config", GA_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });

    const script = document.createElement("script");
    script.async = true;
    script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

    document.head.appendChild(script);
}

const banner = document.getElementById("analytics-consent");

const preference = localStorage.getItem(CONSENT_KEY);

if (preference === "granted") {
    startAnalytics();
} else if (!preference) {
    banner.hidden = false;
}

document.getElementById("analytics-accept").onclick = () => {
    localStorage.setItem(CONSENT_KEY, "granted");
    banner.hidden = true;
    startAnalytics();
};

document.getElementById("analytics-reject").onclick = () => {
    localStorage.setItem(CONSENT_KEY, "denied");
    window["ga-disable-" + GA_ID] = true;
    banner.hidden = true;
    location.reload();
};

document.getElementById("analytics-settings").onclick = () => {
    banner.hidden = false;
};