<div id="chatbot"></div>

<script>

(function () {

    "use strict";

    const chatbot = document.getElementById("chatbot");

    if (!chatbot) return;


    /* CHATBOT CSS */

    const style = document.createElement("style");

    style.textContent = `

        #chatbot {
            position: fixed;

            bottom: 20px;
            right: 15px;

            width: 65px;
            height: 65px;

            z-index: 99999;

            display: flex;
            align-items: center;
            justify-content: center;

            background: transparent;

            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }


        /* IMAGE WRAPPER */

        .czChatImageWrap {
            position: relative;

            width: 100%;
            height: 100%;

            transform-origin: center;

            animation: czChatShake 5s ease-in-out infinite;
        }


        /* CHATBOT IMAGE */

        #chatbot img {
            display: block;

            width: 100%;
            height: 100%;

            object-fit: contain;

            border: none;
            background: transparent;

            user-select: none;
            -webkit-user-drag: none;
        }


        /* MESSAGE NOTIFICATION BADGE */

        .czChatBadge {
            position: absolute;

            top: -3px;
            right: -3px;

            width: 21px;
            height: 21px;

            display: flex;
            align-items: center;
            justify-content: center;

            background: #FF3040;
            color: #FFFFFF;

            font-family: Arial, sans-serif;
            font-size: 11px;
            font-weight: 700;

            border: 2px solid #FFFFFF;
            border-radius: 50%;

            box-sizing: border-box;

            z-index: 2;

            pointer-events: none;
        }


        /* SMOOTH SHAKE + SLIGHT ZOOM */

        @keyframes czChatShake {

            0%, 76%, 100% {
                transform: scale(1) rotate(0deg);
            }

            80% {
                transform: scale(1.07) rotate(-6deg);
            }

            84% {
                transform: scale(1.10) rotate(6deg);
            }

            88% {
                transform: scale(1.07) rotate(-4deg);
            }

            92% {
                transform: scale(1.04) rotate(3deg);
            }

            96% {
                transform: scale(1) rotate(0deg);
            }

        }


        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {

            .czChatImageWrap {
                animation: none;
            }

        }

    `;

    document.head.appendChild(style);


    /* CHATBOT HTML */

    chatbot.innerHTML = `

        <div class="czChatImageWrap">

            <img src="chat.webp"
                 alt="Chat with us"
                 draggable="false">

            <span class="czChatBadge">1</span>

        </div>

    `;

})();

</script>
