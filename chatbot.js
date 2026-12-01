(function () {

    "use strict";

    function initChatbot() {

        let chatbot = document.getElementById("chatbot");

        if (!chatbot) {

            chatbot = document.createElement("div");
            chatbot.id = "chatbot";

            document.body.appendChild(chatbot);

        }


        /* REMOVE OLD STYLE */

        const oldStyle = document.getElementById("czChatbotStyle");

        if (oldStyle) oldStyle.remove();


        /* CHATBOT CSS */

        const style = document.createElement("style");

        style.id = "czChatbotStyle";

        style.textContent = `

            #chatbot {
                position: fixed !important;

                bottom: 20px !important;
                right: 15px !important;

                width: 65px !important;
                height: 65px !important;

                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;

                z-index: 999999 !important;

                background: transparent !important;
                border: none !important;
                box-shadow: none !important;

                overflow: visible !important;

                cursor: pointer;

                -webkit-tap-highlight-color: transparent;
            }


            #chatbot .czChatImageWrap {
                position: relative;

                width: 65px;
                height: 65px;

                overflow: visible;

                transform-origin: center center;

                animation: czChatNotificationShake
                           4s ease-in-out infinite !important;
            }


            #chatbot .czChatImage {
                display: block !important;

                width: 100% !important;
                height: 100% !important;

                object-fit: contain;

                background: transparent;
                border: none;

                user-select: none;
                -webkit-user-drag: none;
            }


            /* RED MESSAGE BADGE */

            #chatbot .czChatBadge {
                position: absolute !important;

                top: -3px;
                right: -3px;

                width: 22px;
                height: 22px;

                display: flex !important;
                align-items: center;
                justify-content: center;

                background: #FF263B !important;
                color: #FFFFFF !important;

                border: 2px solid #FFFFFF;
                border-radius: 50%;

                font-family: Arial, sans-serif;
                font-size: 12px;
                font-weight: 700;
                line-height: 1;

                box-sizing: border-box;

                z-index: 10;

                pointer-events: none;
            }


            /* SHAKE AND ZOOM */

            @keyframes czChatNotificationShake {

                0%, 65%, 100% {
                    transform: scale(1) rotate(0deg);
                }

                70% {
                    transform: scale(1.08) rotate(-7deg);
                }

                75% {
                    transform: scale(1.10) rotate(7deg);
                }

                80% {
                    transform: scale(1.08) rotate(-5deg);
                }

                85% {
                    transform: scale(1.05) rotate(5deg);
                }

                90% {
                    transform: scale(1.02) rotate(-2deg);
                }

                95% {
                    transform: scale(1) rotate(0deg);
                }

            }


            @media (prefers-reduced-motion: reduce) {

                #chatbot .czChatImageWrap {
                    animation: none !important;
                }

            }

        `;

        document.head.appendChild(style);


        /* MOVE CHATBOT OUTSIDE OTHER CONTAINERS */

        document.body.appendChild(chatbot);


        /* CHATBOT IMAGE AND BADGE */

        chatbot.innerHTML = `

            <div class="czChatImageWrap">

                <img
                    class="czChatImage"
                    src="chat.webp"
                    alt="Chat with us"
                    draggable="false"
                >

                <span class="czChatBadge">1</span>

            </div>

        `;

    }


    /* WAIT FOR PAGE TO LOAD */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initChatbot,
            { once: true }
        );

    } else {

        initChatbot();

    }

})();
