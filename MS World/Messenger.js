window.OS.addApp({
    id: 'ms_messenger',
    title: 'MS Messager',
    icon: '💬',
    onOpen: () => {
        const frame = document.createElement('iframe');
        frame.src = 'Messenger.html';
        frame.style.cssText = 'width:100%;height:100%;border:none;background:#141b24;';
        window.OS.openWindow({
            id: 'ms_messenger',
            title: 'MS Messager',
            icon: '💬',
            contentEl: frame
        });
    }
});
