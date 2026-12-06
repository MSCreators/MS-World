window.OS.addApp({
    id: 'ms_browser',
    title: 'MS Browser',
    icon: '🌐',
    onOpen: () => {
        const frame = document.createElement('iframe');
        frame.src = 'browser.html';
        frame.style.cssText = 'width:100%;height:100%;border:none;background:#fff;';
        window.OS.openWindow({
            id: 'ms_browser',
            title: 'MS Browser',
            icon: '🌐',
            contentEl: frame
        });
    }
});
