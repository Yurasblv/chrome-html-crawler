import React, { useEffect, useState } from 'react';

const Popup: React.FC = () => {
    const [isHTMLExist, setIsHTMLExist] = useState<boolean | null>(null); // null = загрузка
    const [downloaded, setDownloaded] = useState(false);


    useEffect(() => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const activeTabId = tabs[0]?.id;
            if (!activeTabId) {
                setIsHTMLExist(false);
                return;
            }

            chrome.tabs.sendMessage(
                activeTabId,
                { type: 'checkPage' },
                (response: { exists: boolean }) => {
                    if (chrome.runtime.lastError || !response) {
                        console.error('Ошибка получения HTML:', chrome.runtime.lastError);
                        setIsHTMLExist(false);
                        return;
                    }
                    const value = response.exists;

                    setIsHTMLExist(value);
                }
            );
        });
    }, []);

    const downloadHTML = () => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const activeTab = tabs[0];
            const activeTabId = activeTab?.id;
            const tabUrl = activeTab?.url;

            if (!activeTabId || !tabUrl) return;

            chrome.tabs.sendMessage(
                activeTabId,
                { type: 'getPageHTML' },
                (response: { html?: string } | undefined) => {
                    if (response?.html) {
                        const blob = new Blob([response.html], { type: 'text/html' });
                        const url = URL.createObjectURL(blob);

                        const hostname = (() => {
                            try {
                                return new URL(tabUrl).hostname.split('.')[1];
                            } catch {
                                return 'undefined';
                            }
                        })();

                        const a = Object.assign(document.createElement('a'), {
                            href: url,
                            download: `page-${hostname}.html`
                        });

                        a.click();

                        URL.revokeObjectURL(url);
                        setDownloaded(true);
                    } else {
                        alert('Fail. No page downloaded.');
                    }
                }
            );
        });
    };

    if (isHTMLExist === null) {
        return (
            <div className='popup'>
                <p>Scanning...</p>
            </div>
        );
    }

    return (
        <div className='popup'>
            {isHTMLExist ? (
                <>
                    <h3 style={{ color: 'green' }} >Detected HTML code. Click to download file.</h3>
                    <button className='btn' onClick={downloadHTML} disabled={downloaded}>
                        {downloaded ? 'Downloaded' : 'Download'}
                    </button>
                </>
            ) : (
                <h3 style={{ color: 'red'}} >HTML was not detected! Try to reload page.</h3>
            )}
        </div>
    );
};

export default Popup;