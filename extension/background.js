/* Twitch Drops Filter - toolbar button
 * Clicking the extension icon opens https://www.twitch.tv/drops/campaigns
 * in a brand new tab. Existing Twitch tabs are left untouched.
 */
(() => {
  'use strict';

  const DROPS_URL = 'https://www.twitch.tv/drops/campaigns';
  const action = chrome.browserAction || chrome.action;

  action.onClicked.addListener(() => {
    chrome.tabs.create({ url: DROPS_URL });
  });
})();
