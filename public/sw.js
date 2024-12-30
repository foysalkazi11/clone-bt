self.addEventListener("push", function (event) {
  if (event.data) {
    try {
      const data = event.data.json();
      console.log('Push data:', data);
      const options = {
        body: data.body,
        icon: data.icon || "/icon.png",
        badge: "/badge.png",
        vibrate: [100, 50, 100],
        data: {
          dateOfArrival: Date.now(),
          primaryKey: "2",
        },
      };
      event.waitUntil(
        self.registration.showNotification(data.title, options)
          .then(() => console.log('Notification displayed'))
          .catch(err => console.error('Notification display error:', err))
      );
    } catch (err) {
      console.error('Error parsing push data:', err);
    }
  } else {
    console.warn('Push event has no data');
  }
});

self.addEventListener("notificationclick", function (event) {
  console.log("Notification click received.", event);
  event.notification.close();
  event.waitUntil(clients.openWindow("/blending"));
});

self.addEventListener('install', event => {
  console.log('Service worker installed');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('Service worker activated');
  event.waitUntil(self.clients.claim());
});