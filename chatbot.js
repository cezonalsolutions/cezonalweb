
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

    `;

    document.head.appendChild(style);


    /* CHATBOT IMAGE */

    chatbot.innerHTML = `

        <img src="chat.webp"
             alt="Chat with us"
             draggable="false">

    `;

})();

