// 1. Активация Service Worker (сразу берет управление страницей без перезагрузки)
self.addEventListener('install', event => {
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(clients.claim());
});

// 2. Получение фонового Push-уведомления от сервера
self.addEventListener('push', event => {
    let data = {};

    // Безопасно парсим данные (на случай, если сервер прислал обычный текст вместо JSON)
    if (event.data) {
        try {
            data = event.data.json();
        } catch (e) {
            data = { body: event.data.text() };
        }
    }

    const title = data.title || 'Новое уведомление';
    const options = {
        body: data.body || 'У вас новое сообщение!',
        icon: data.icon || 'https://flaticon.com',
        badge: data.badge || 'https://flaticon.com',
        vibrate:,
        data: {
            url: data.url || '/' // Ссылка, которая откроется при клике
        }
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

// 3. Обработка клика пользователя по всплывшему уведомлению
self.addEventListener('notificationclick', event => {
    event.notification.close(); // Закрываем баннер уведомления

    const targetUrl = event.notification.data?.url || '/';

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windowClients => {
            // Если вкладка с этим адресом уже открыта — переключаемся на нее
            for (const client of windowClients) {
                if (client.url === targetUrl && 'focus' in client) {
                    return client.focus();
                }
            }
            // Если не открыта — открываем новое окно/вкладку
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
});
