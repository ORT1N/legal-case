"use strict";

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("sw.js").catch(error => {
    console.warn("ORTAQ offline support could not be enabled.", error);
  });
}
