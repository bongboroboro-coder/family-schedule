importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "family-68977.firebaseapp.com",
  databaseURL: "https://family-68977-default-rtdb.firebaseio.com",
  projectId: "family-68977",
  storageBucket: "family-68977.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "우리집 스케줄";
  const body = payload?.notification?.body || "새 가족 메모가 도착했어요!";

  const badgePromise = ("setAppBadge" in self.registration)
    ? self.registration.setAppBadge(1).catch(() => {})
    : Promise.resolve();

  const notifyPromise = self.registration.showNotification(title, {
    body,
    icon: "./icon.png",
    badge: "./icon.png",
    tag: "family-memo-alert",
    renotify: true
  });

  return Promise.all([badgePromise, notifyPromise]);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
