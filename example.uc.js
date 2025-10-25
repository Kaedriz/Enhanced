// ==UserScript==
// @name           Test Script
// @description    Test if userChrome.js manager is working
// @include        main
// @ignorecache
// ==/UserScript==

(function() {
  console.log("USERCHROME.JS TEST - MANAGER WORKING!");

  // Try to add a visible element to the browser UI
  try {
    // Wait for the browser window to fully initialize
    setTimeout(() => {
      let document = window.document;

      // Create a notification bar
      if (document.getElementById("browser") && document.createXULElement) {
        let notification = document.createXULElement("hbox");
        notification.setAttribute("style", "background-color: green; color: white; padding: 5px; font-weight: bold; text-align: center;");
        notification.textContent = "userChrome.js manager is working!";

        // Try to insert into the browser
        let browserBox = document.getElementById("browser");
        if (browserBox && browserBox.parentNode) {
          browserBox.parentNode.insertBefore(notification, browserBox);
        }
      }
    }, 3000); // 3 second delay to ensure browser is loaded
  } catch (e) {
    console.error("Failed to create notification:", e);
  }
})();
