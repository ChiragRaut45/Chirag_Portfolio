const GA_ID = "G-ZRHXXZQMLY";

let disabled = false;

try {
    disabled =
        localStorage.getItem("portfolio_analytics_consent") === "denied";
} catch {
    disabled = true;
}

if (navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1") {
    disabled = true;
}

window["ga-disable-" + GA_ID] = disabled;

if (!disabled) {
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
    });

    gtag("js", new Date());

    gtag("config", GA_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_prefix: "chirag_portfolio",
        cookie_domain: "none",
        page_location: location.origin + location.pathname
    });

    const script = document.createElement("script");
    script.async = true;
    script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

    document.head.appendChild(script);
}

document.getElementById("analytics-opt-out")
    ?.addEventListener("click", () => {
        window["ga-disable-" + GA_ID] = true;
        try {
            localStorage.setItem("portfolio_analytics_consent", "denied");
            location.reload();
        } catch {
            alert("Analytics disabled for this page.");
        }
    });