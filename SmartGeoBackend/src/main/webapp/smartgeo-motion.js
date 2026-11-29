"use strict";

/*
 * SmartGeo - animations visuelles uniquement.
 * Aucun appel API et aucune modification des donnees.
 */

(() => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let currentAnimation = null;

    document.addEventListener("click", event => {

        const button = event.target.closest(
            "#adminNav button, #navigation button"
        );

        if (!button || reducedMotion.matches) {
            return;
        }

        const content = document.getElementById("adminContent")
            || document.getElementById("content");

        if (!content || typeof content.animate !== "function") {
            return;
        }

        if (currentAnimation) {
            currentAnimation.cancel();
        }

        requestAnimationFrame(() => {

            currentAnimation = content.animate(
                [
                    { opacity: 0.68 },
                    { opacity: 1 }
                ],
                {
                    duration: 260,
                    easing: "ease-out"
                }
            );

        });

    }, true);

})();