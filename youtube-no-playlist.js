// ==UserScript==
// @name         Youtube No Playlist
// @namespace    http://tampermonkey.net/
// @version      0.4
// @description  Add a link to YouTube playlists to play video without list.
// @author       You
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

setInterval(function() {
    if (location.pathname !== "/playlist") {
        return;
    }

    const titles = document.querySelectorAll(
        'yt-lockup-view-model h3 > a.ytLockupMetadataViewModelTitle[href^="/watch?"]'
    );
    for (const title of titles) {
        const params = new URL(title.href).searchParams;
        const videoId = params.get("v");
        if (!videoId || !params.get("list")) {
            continue;
        }

        const heading = title.parentElement;
        let link = heading.parentElement.querySelector(":scope > a.watch-without-list");
        if (!link) {
            link = document.createElement("a");
            link.className = "watch-without-list";
            link.textContent = "watch without list";
            heading.after(link);
        }
        link.href = "/watch?" + new URLSearchParams({v: videoId});
    }
}, 1000);
