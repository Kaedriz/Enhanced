// ==UserScript==
// @name we-test
// @include   main
// @include   about:config
// @include   about:preferences*
// @ignorecache
// ==/UserScript==

// import * as UC_API from "chrome://userchromejs/content/uc_api.sys.mjs";

// UC_API.Utils.createElement(document, "menuitem", { id: "someid", class: "aClass", label: "some label" })

// console.log('TEST SYSTEM SCRIPT');

function onAboutConfigDOMContentLoaded() {
    console.log("about:config DOMContent is loaded")
}
function onAboutPreferencesComplete() {
    console.log("about:preferences is complete")
    console.log('HMM');
}
function onMainWindowReady() {
    console.log("main window is ready")
}

switch (document.location.pathname) {
    case "preferences": {
        document.onreadystatechange = () => {
            if (document.readyState === "complete") {
                onAboutPreferencesComplete()
                console.log('HMM 2');
                console.log(document.querySelector('#categories'));
            }
        }
    }
        break;
    case "config": {
        onAboutConfigDOMContentLoaded()
    }
        break;
    case "/content/browser.xhtml": {
        UC_API.Windows.waitWindowLoading(window)
            .then(onMainWindowReady)
    }
}

document.onreadystatechange = () => {
    if (document.readyState === "complete") {
        console.log('TEST TEST');

    }
}

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOMContent is loadeddd");
    console.log(document.location.pathname);
    console.log(document.querySelector('#categories'));
    
    if(document.location.pathname === 'preferences') {
        console.log('preferences OPENED');
        
    }

})
