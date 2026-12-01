(function () {

    "use strict";

    function initChatbot() {

        let chatbot = document.getElementById("chatbot");

        if (!chatbot) {
            chatbot = document.createElement("div");
            chatbot.id = "chatbot";
        }

        document.body.appendChild(chatbot);


        /* FONT AWESOME */

        if (!document.querySelector(
            'link[href*="font-awesome"]'
        )) {

            const fa = document.createElement("link");

            fa.rel = "stylesheet";

            fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";

            document.head.appendChild(fa);

        }


        /* REMOVE OLD CSS */

        const oldStyle =
            document.getElementById("czChatbotStyle");

        if (oldStyle) oldStyle.remove();


        const style = document.createElement("style");

        style.id = "czChatbotStyle";

        style.textContent = `

            /* FLOATING CHATBOT */

            #chatbot {
                position: fixed !important;

                bottom: 20px !important;
                right: 15px !important;

                width: 65px !important;
                height: 65px !important;

                display: block !important;

                z-index: 999999 !important;

                background: transparent !important;
                border: none !important;
                box-shadow: none !important;

                overflow: visible !important;

                font-family: 'DM Sans', sans-serif;

                -webkit-tap-highlight-color: transparent;
            }


            /* FLOATING CHAT IMAGE */

            #czChatLauncher {
                position: relative;

                width: 65px;
                height: 65px;

                padding: 0;
                margin: 0;

                background: transparent;
                border: none;

                cursor: pointer;
                overflow: visible;

                animation: czChatNotificationShake
                           4s ease-in-out infinite;
            }

            #czChatLauncher img {
                display: block;

                width: 100%;
                height: 100%;

                object-fit: contain;

                border: none;

                user-select: none;
                -webkit-user-drag: none;
            }


            /* NOTIFICATION BADGE */

            #czChatBadge {
                position: absolute;

                top: -3px;
                right: -3px;

                width: 22px;
                height: 22px;

                display: flex;
                align-items: center;
                justify-content: center;

                background: #FF263B;
                color: #FFFFFF;

                border: 2px solid #FFFFFF;
                border-radius: 50%;

                font-family: Arial, sans-serif;
                font-size: 12px;
                font-weight: 700;

                box-sizing: border-box;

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


            /* MAIN CHAT PANEL */

            #czChatPanel {
                position: absolute;

                bottom: 80px;
                right: 0;

                width: min(360px, calc(100vw - 30px));

                height: 480px;
                max-height: calc(100dvh - 120px);

                display: flex;
                flex-direction: column;

                background: #FFFFFF;

                border: 1px solid #E8E8E8;
                border-radius: 22px;

                box-shadow: 0 12px 45px rgba(0,0,0,.14);

                overflow: hidden;
                box-sizing: border-box;

                opacity: 0;
                visibility: hidden;

                transform: translateY(20px) scale(.95);
                transform-origin: bottom right;

                transition:
                    transform .3s cubic-bezier(.22,1,.36,1),
                    opacity .25s ease,
                    visibility .25s ease;

                pointer-events: none;
            }


            #czChatPanel.czChatOpen {
                opacity: 1;
                visibility: visible;

                transform: translateY(0) scale(1);

                pointer-events: auto;
            }


            /* NEW CHAT HEADER */

            #chatbot .czChatHeader {
                display: flex;
                align-items: center;
                justify-content: space-between;

                gap: 10px;

                padding: 12px 15px;

                background: #07852D;

                flex-shrink: 0;
                box-sizing: border-box;
            }


            /* HEADER LEFT SIDE */

            #chatbot .czChatHeaderLeft {
                display: flex;
                align-items: center;

                gap: 10px;

                flex: 1;
                min-width: 0;
            }


            /* CS.PNG CIRCULAR IMAGE */

            #chatbot .czChatAvatar {
                width: 42px;
                height: 42px;

                flex-shrink: 0;

                display: flex;
                align-items: center;
                justify-content: center;

                background: #FFFFFF;

                border-radius: 50%;

                overflow: hidden;
            }

            #chatbot .czChatAvatar img {
                display: block;

                width: 100%;
                height: 100%;

                object-fit: cover;

                border-radius: 50%;

                border: none;

                user-select: none;
                -webkit-user-drag: none;
            }


            /* HELP ASSISTANT TEXT */

            #chatbot .czChatHeaderName {
                font-family: 'DM Sans', sans-serif;

                font-size: 16px;
                font-weight: 600;

                color: #FFFFFF;

                line-height: 1.3;

                white-space: nowrap;
            }


            /* CLOSE BUTTON */

            #czChatClose {
                width: 30px;
                height: 30px;

                display: flex;
                align-items: center;
                justify-content: center;

                flex-shrink: 0;

                background: transparent;

                border: none;

                color: #FFFFFF;

                font-size: 21px;

                cursor: pointer;

                padding: 0;
            }


            /* MESSAGE AREA */

            #czChatMessages {
                flex: 1;
                min-height: 0;

                display: flex;
                flex-direction: column;

                gap: 12px;

                padding: 15px;

                background: #F7F8FA;

                overflow-y: auto;
                overscroll-behavior: contain;

                scrollbar-width: thin;
            }


            .czChatDate {
                text-align: center;

                font-size: 11px;
                color: #999999;

                margin-bottom: 4px;
            }


            /* ASSISTANT MESSAGE */

            .czChatBotMessage {
                align-self: flex-start;

                max-width: 85%;

                padding: 12px 14px;

                background: #FFFFFF;

                border-radius: 4px 15px 15px 15px;

                color: #17231B;

                font-size: 13px;
                font-weight: 400;
                line-height: 1.6;

                overflow-wrap: anywhere;
            }


            /* USER MESSAGE */

            .czChatUserMessage {
                align-self: flex-end;

                max-width: 85%;

                padding: 11px 14px;

                background: #07852D;

                border-radius: 15px 4px 15px 15px;

                color: #FFFFFF;

                font-size: 13px;
                line-height: 1.5;

                white-space: pre-wrap;
                overflow-wrap: anywhere;

                animation: czChatMessageEntry .2s ease;
            }


            @keyframes czChatMessageEntry {

                from {
                    opacity: 0;
                    transform: translateY(6px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }

            }


            /* BOTTOM INPUT AREA */

            .czChatFooter {
                padding: 12px;

                background: #FFFFFF;

                border-top: 1px solid #EEEEEE;

                flex-shrink: 0;
            }


            #czChatForm {
                display: flex;
                align-items: center;

                gap: 8px;

                margin: 0;
            }


            /* INPUT FIELD */

            #czChatInput {
                flex: 1;

                min-width: 0;
                height: 43px;

                padding: 0 14px;

                background: #F5F6F7;

                border: 1px solid #E8E8E8;
                border-radius: 25px;

                outline: none;

                font-family: 'DM Sans', sans-serif;
                font-size: 16px;

                color: #17231B;

                box-sizing: border-box;
            }


            #czChatInput::placeholder {
                color: #999999;
                font-size: 13px;
            }


            #czChatInput:focus {
                border-color: #07852D;
            }


            /* SEND BUTTON */

            #czChatSend {
                width: 43px;
                height: 43px;

                flex-shrink: 0;

                display: flex;
                align-items: center;
                justify-content: center;

                background: #07852D;

                color: #FFFFFF;

                border: none;
                border-radius: 50%;

                cursor: pointer;

                font-size: 17px;

                padding: 0;

                transition: transform .15s ease;
            }


            #czChatSend:active {
                transform: scale(.92);
            }


            #czChatSend:disabled {
                opacity: .5;
                cursor: default;
            }


            /* POWERED BY */

            .czChatPowered {
                margin-top: 9px;

                text-align: center;

                font-size: 9px;
                font-weight: 500;

                color: #999999;
            }


            /* STOP SHAKE WHEN CHAT OPEN */

            #chatbot.czChatActive #czChatLauncher {
                animation: none;
            }


            /* MOBILE RESPONSIVE */

            @media (max-width: 600px) {

                #czChatPanel {
                    width: min(350px, calc(100vw - 30px));

                    height: 450px;

                    border-radius: 20px;
                }

            }


            /* REDUCED MOTION */

            @media (prefers-reduced-motion: reduce) {

                #czChatLauncher,
                .czChatUserMessage {
                    animation: none;
                }

                #czChatPanel {
                    transition: none;
                }

            }

        `;

        document.head.appendChild(style);


        /* CHATBOT HTML */

        chatbot.innerHTML = `

            <button id="czChatLauncher"
                    type="button"
                    aria-label="Open chat"
                    aria-expanded="false"
                    aria-controls="czChatPanel">

                <img src="chat.webp"
                     alt="Chat with us"
                     draggable="false">

                <span id="czChatBadge">1</span>

            </button>


            <div id="czChatPanel"
                 role="dialog"
                 aria-label="Help Assistant"
                 aria-hidden="true"
                 inert>


                <!-- NEW HEADER -->

                <div class="czChatHeader">

                    <div class="czChatHeaderLeft">

                        <div class="czChatAvatar">

                            <img src="cs.png"
                                 alt=""
                                 draggable="false">

                        </div>


                        <div class="czChatHeaderName">

                            Help Assistant

                        </div>

                    </div>


                    <button id="czChatClose"
                            type="button"
                            aria-label="Close chat">

                        <i class="fa-solid fa-xmark"></i>

                    </button>

                </div>


                <!-- CHAT MESSAGES -->

                <div id="czChatMessages"
                     role="log"
                     aria-live="polite">

                    <div class="czChatDate">

                        Today

                    </div>


                    <div class="czChatBotMessage">

                        Hi there! 👋<br>

                        Welcome to Cezonal Solutions.
                        How can we help you today?

                    </div>

                </div>


                <!-- INPUT AND SEND BUTTON -->

                <div class="czChatFooter">

                    <form id="czChatForm">

                        <input
                            id="czChatInput"
                            type="text"
                            placeholder="Type your message..."
                            aria-label="Your message"
                            autocomplete="off"
                            maxlength="1000"
                        >


                        <button id="czChatSend"
                                type="submit"
                                aria-label="Send message"
                                disabled>

                            <i class="fa-solid fa-paper-plane"></i>

                        </button>

                    </form>


                    <div class="czChatPowered">

                        Powered by Cezonal Solutions

                    </div>

                </div>

            </div>

        `;


        /* GET CHAT ELEMENTS */

        const launcher =
            document.getElementById("czChatLauncher");

        const panel =
            document.getElementById("czChatPanel");

        const closeButton =
            document.getElementById("czChatClose");

        const badge =
            document.getElementById("czChatBadge");

        const form =
            document.getElementById("czChatForm");

        const input =
            document.getElementById("czChatInput");

        const sendButton =
            document.getElementById("czChatSend");

        const messages =
            document.getElementById("czChatMessages");


        /* OPEN CHAT */

        function openChat() {

            panel.inert = false;

            panel.classList.add("czChatOpen");

            chatbot.classList.add("czChatActive");

            panel.setAttribute("aria-hidden", "false");

            launcher.setAttribute("aria-expanded", "true");

            launcher.setAttribute("aria-label", "Close chat");

            badge.style.display = "none";

            messages.scrollTop = messages.scrollHeight;

        }


        /* CLOSE CHAT */

        function closeChat() {

            input.blur();

            launcher.focus({ preventScroll: true });

            panel.classList.remove("czChatOpen");

            chatbot.classList.remove("czChatActive");

            panel.setAttribute("aria-hidden", "true");

            launcher.setAttribute("aria-expanded", "false");

            launcher.setAttribute("aria-label", "Open chat");

            panel.inert = true;

        }


        /* CHAT LAUNCHER CLICK */

        launcher.addEventListener("click", function () {

            if (panel.classList.contains("czChatOpen")) {

                closeChat();

            } else {

                openChat();

            }

        });


        closeButton.addEventListener("click", closeChat);


        /* ENABLE SEND BUTTON */

        input.addEventListener("input", function () {

            sendButton.disabled = !input.value.trim();

        });


        /* SEND USER MESSAGE */

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = input.value.trim();

            if (!message) return;


            const bubble = document.createElement("div");

            bubble.className = "czChatUserMessage";

            bubble.textContent = message;

            messages.appendChild(bubble);


            input.value = "";

            sendButton.disabled = true;

            messages.scrollTop = messages.scrollHeight;

            input.focus({ preventScroll: true });


            // AI backend connection will be added here.

        });


        /* ESCAPE KEY */

        chatbot.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                panel.classList.contains("czChatOpen")
            ) {

                closeChat();

            }

        });

    }


    /* INITIALIZE CHATBOT */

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
