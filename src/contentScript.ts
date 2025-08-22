type ChromeMessageHandler = (
    message: any,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: any) => void
) => void;

const messageHandlers: Record<string, ChromeMessageHandler> = {
    checkPage: (_message, _sender, sendResponse) => {
        const htmlExists = !!document.documentElement.outerHTML;
        sendResponse({ exists: htmlExists });
        },
    getPageHTML: (_message, _sender, sendResponse) => {
        sendResponse({ html: document.documentElement.outerHTML });
        },
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const handler = messageHandlers[message.type];
    if (handler) {
        handler(message, sender, sendResponse);
        return true;
    }
    console.warn('Unhandled message', message, sender, sendResponse);
});