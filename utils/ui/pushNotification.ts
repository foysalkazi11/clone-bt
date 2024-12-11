interface Notification {
  title: string;
  body: string;
  icon?: string;
  data?: NotificationOptions["data"];
  /** To maintain id of the notification so that if a new notification comes with this same tag the previous one would be replaced instead of appearing on top */
  tag?: string;
  onClick?: (data: NotificationOptions["data"] & { sound?: string }) => void;
}

function pushNotification(
  notification: Notification,
  options?: NotificationOptions,
) {
  const { title, body, icon, tag, data, onClick } = notification;
  let instance: globalThis.Notification;
  if (!("Notification" in window)) {
    // Check if the browser supports notifications
    alert("This browser does not support desktop notification");
  } else if (Notification.permission === "granted") {
    // Check whether notification permissions have already been granted;
    // if so, create a notification
    const instance = new Notification(title, {
      body,
      icon,
      tag,
      data,
      ...options,
    });
    if (onClick) {
      instance.addEventListener("click", () => {
        // alert(instance.data);
        // console.log(instance.data);
        onClick(instance.data);
      });
    }
  } else if (Notification.permission !== "denied") {
    // We need to ask the user for permission
    Notification.requestPermission().then((permission) => {
      // If the user accepts, let's create a notification
      if (permission === "granted") {
        const instance = new Notification(
          title,
          //    {
          //   body,
          //   icon,
          //   tag,
          //   data,
          //   // //@ts-ignore
          //   // sound:
          //   //   "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/static/apple.mp3",
          //   // vibrate: [200, 100, 200],
          //   ...options,
          // }
        );
      }
    });
  }
}

export default pushNotification;
