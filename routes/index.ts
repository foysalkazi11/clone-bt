const routes = Object.freeze({
  login: "/login",
  signup: "/auth/signup",
  auth: {
    verification: "/auth/verification",
  },
  spaces: {
    discovery: "/",
    joined: "/home/meetups",
    feed: "/home/meetups",
    feeds: "/spaces/feed/meetups",
    details: "/spaces/space/id/page",
    rooms: {
      home: "",
      details() {
        return `http://localhost:4000/spaces/6541fb2b6bb5c182179337d6/rooms/?room=65671349d2c28d34edbd9c78`;
      },
    },
  },
});

export const PUBLIC_ROUTES = Object.freeze([
  "/login",
  "/signup",
  routes.auth.verification,
  "/forget_password",
  "/privacy_policy",
  "/terms_and_conditions",
]);

export default routes;
