// ==UserScript==
// @name         CLK - Devtools Unlock
// @namespace    house.kim.bravemag
// @version      1.4.0
// @description  Neutralise known page-side adblock and interaction locks without bypassing captcha or navigation.
// @match        https://clksz.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    window.__clkDevtoolsUnlock = '1.4.0';

    const originalFetch = window.fetch;
    if (typeof originalFetch === 'function') {
        window.fetch = function (...args) {
            const url = typeof args[0] === 'string'
                ? args[0]
                : args[0] instanceof Request
                    ? args[0].url
                    : '';

            if (/^https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js(?:[?#]|$)/.test(url)) {
                return Promise.resolve(new Response('', {
                    status: 200,
                    headers: { 'Content-Type': 'application/javascript' },
                }));
            }
            return originalFetch.apply(this, args);
        };
    }

    const lockProperties = [
        'oncontextmenu',
        'onselectstart',
        'ondragstart',
        'oncopy',
        'oncut',
        'onpaste',
    ];

    for (const name of lockProperties) {
        for (const object of [window, document, HTMLElement.prototype]) {
            Object.defineProperty(object, name, {
                configurable: true,
                get: () => null,
                set: () => {},
            });
        }
    }

    const nativeAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, listener, options) {
        if (type === 'DOMContentLoaded') {
            const originalListener = listener;
            listener = function (...args) {
                try {
                    const result = originalListener.apply(this, args);
                    removeDetector();
                    return result;
                } catch (error) {
                    removeDetector();
                    console.debug('[CLK unlock] Blocked a DOMContentLoaded detector:', error);
                }
            };
        }

        if ((this === window || this === document) &&
            ['contextmenu', 'selectstart', 'dragstart', 'copy', 'cut', 'paste'].includes(type)) {
            return;
        }
        return nativeAddEventListener.call(this, type, listener, options);
    };

    const removeDetector = () => {
        for (const element of document.querySelectorAll('body *')) {
            const text = element.textContent;
            if (text && text.includes('Brave Shields is blocking ads') && !element.querySelector('form')) {
                element.remove();
            }
        }
    };

    const observer = new MutationObserver(removeDetector);
    observer.observe(document, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', () => {
        removeDetector();
        observer.disconnect();
    }, { once: true });

    const nativeSetInterval = window.setInterval;
    window.setInterval = function (handler, timeout, ...args) {
        if (typeof handler === 'function' &&
            /devtools|outerWidth|outerHeight|debugger|c2e2b7dbb/i.test(Function.prototype.toString.call(handler))) {
            return 0;
        }
        return nativeSetInterval.call(this, handler, timeout, ...args);
    };
})();
