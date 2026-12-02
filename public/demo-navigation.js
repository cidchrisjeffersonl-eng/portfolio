const navigationStyles = document.createElement("link");
navigationStyles.rel = "stylesheet";
navigationStyles.href = "/demo-navigation.css";
document.head.append(navigationStyles);

const returnLink = document.createElement("a");
returnLink.className = "demo-return-link";
returnLink.href = "/";
returnLink.setAttribute("aria-label", "Back to portfolio home");
returnLink.innerHTML = '<span aria-hidden="true">←</span><span>Back to portfolio</span>';
document.body.append(returnLink);
