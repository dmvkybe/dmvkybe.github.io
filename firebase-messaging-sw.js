importScripts("https://gstatic.com");
importScripts("https://gstatic.com");

firebase.initializeApp({
  apiKey: "AIzaSyBNZYpVJVLQ_wzGbWG7qGp0ZB0spAYClF4",
  authDomain: "mobile-d8a5c.firebaseapp.com",
  projectId: "mobile-d8a5c",
  storageBucket: "mobile-d8a5c.firebasestorage.app",
  messagingSenderId: "162611823290",
  appId: "1:162611823290:web:b51a3d3ce92ce849197883",
  measurementId: "G-YJYPFCTSR4"
});

const messaging = firebase.messaging();

// Обработка фоновых уведомлений (когда вкладка закрыта или свернута)
messaging.onBackgroundMessage((payload) => {
  console.log("Получено фоновое сообщение:", payload);
  const title = payload.notification?.title || "Новое уведомление";
  const options = {
    body: payload.notification?.body || "",
    icon: payload.notification?.icon || ""
  };
  self.registration.showNotification(title, options);
});
