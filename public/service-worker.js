if (!self.define) {
  let e,
    s = {};
  const a = (a, n) => (
    (a = new URL(a + ".js", n).href),
    s[a] ||
      new Promise((s) => {
        if ("document" in self) {
          const e = document.createElement("script");
          (e.src = a), (e.onload = s), document.head.appendChild(e);
        } else (e = a), importScripts(a), s();
      }).then(() => {
        let e = s[a];
        if (!e) throw new Error(`Module ${a} didn’t register its module`);
        return e;
      })
  );
  self.define = (n, i) => {
    const t =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (s[t]) return;
    let c = {};
    const r = (e) => a(e, t),
      o = { module: { uri: t }, exports: c, require: r };
    s[t] = Promise.all(n.map((e) => o[e] || r(e))).then((e) => (i(...e), c));
  };
}
define(["./workbox-f1770938"], function (e) {
  "use strict";
  importScripts(),
    self.skipWaiting(),
    e.clientsClaim(),
    e.precacheAndRoute(
      [
        {
          url: "/_next/static/chunks/1145-3f1ee8b083ce6115.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1172-186b1770122b924a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1213.e98fcb77290e6d04.js",
          revision: "e98fcb77290e6d04",
        },
        {
          url: "/_next/static/chunks/1268-3dd95e459abaa02b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1285-3984ff1fdaaad543.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1291-c5e040af22022bd6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/144d3bae-70128a320d4a979a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/149-2626164ffd35b6e4.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1631-e9f2c85212b5aa6d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/1727-7b3e7802128fb05c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2213-be9db031f08ea068.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2305-697c8128518118eb.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2321-8bb0e6dd091e9711.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2346-75dabaf965b890fe.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2348-c3385e1d42d1849f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2361-68eee6a37456fd3e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2467-0843b1100a1975a4.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2676-08e5a0731a1607d3.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2679-011e4a4282712a0b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/268-9f37dcc9d0f28d1f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2725-cb9048d50cfb670e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/2879-59db352fbf8cc615.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3040-7fb6bab384ed4c67.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/318-23ae8619365c1296.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3404-7b8dd8ca2abc785d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3448-f7209b6282ab7a85.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3464-6de377b22afb5f2d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3742-29ad73ae27a51b54.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3823-31115ec83fb5ed79.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/3908-736f04cba553ffca.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/391-8b08f068c9ddb0f6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4219-ceee055f0b9b7b97.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4379-33fbda9238af038d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4582-de570d6e1901eb47.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/460-2d96c50fd999107d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4798-99dcc50aa67419c6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4899-e2471ef716aa764b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/490-8dd2957a20f9f20a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4937-a1962d5ef63ac124.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/4956-6defaf2915c9f5f3.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/5066-3e7961d866bc334e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/5460-2dea353f8516b980.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/54a60aa6-4484d62440238887.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/5500-893f31e46898f9cd.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/5674-e0eec81a1065d81e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/5981-9c2a56b86531d115.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/600-9f288ba6ed9f481b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6145-e0c6c48d2749350b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/62e89220-26cd267c011baa3b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6591-8cb7fc3f877ef0ab.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6599-a736cefb379bdd23.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6618-1d1e6b18360ba202.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6663-faf8593d5bcda326.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6690-b70960829080c10a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/67e56481-71058bbc699f0182.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/686-3e3a9216a2403c2a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6971-19011a73a969356f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/6997-0c5d85d7038451dc.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/704-25f73fb29247a4d9.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/70e0d97a-48632753ce239fb9.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7149-9ae1ad5117864a85.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7272-ab13597c37aa84ba.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7310-a204ab36f4616917.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7598-5a4b330d962bb91e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7600-eca2932fc73bbf59.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7648-dbb5347cfccd5e67.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7937-9d9b50139eff210a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/7965-dff4ebb400163e09.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8028-1f8d4cc72953469a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8095-5cea6b7b79bcb284.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8126-901c43f5afce9d8b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8135-2581c43daa3f3ffa.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8158-35cb34ddbaa99275.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8269-39949c4b35d54026.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8294-21f969a76600d8d1.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8461-12988fa4677f587a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8474-5b2902f6877b0884.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8477-9a3f4415a4e52326.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8587-c8afc8f4f7ec31a8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8608-660d57b44573f061.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8927-b554a49936b48ef5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8938-aa5ace44e5e5b9ba.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/8b972f87-61967597d1d816d7.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9208-2fc5496e492c1912.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9214-03f534379337ca84.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9321-09e69169a4ffa5a3.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9415-9e9719f5f1bc7cd1.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9500-b6f47508fd4f0f0d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9501-833df90111068353.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9519-5ef44a50460c4e1b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9836-e5cb03d0a44137e0.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9902-217c954833bc168f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9949-2c871feb1da45f2b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/9963-8a6b36dc8ec3df43.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/%5B...catchAll%5D/page-d02dc7ed5d269544.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/google-drive/page-7d44071c2bb8f523.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/notion/loading-45eecfe37a941362.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/notion/page-abe46d86193ea5fc.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/%5BactionType%5D/page-5b3345497f1e48af.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/layout-8e7c48bab1a8917b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/page-2eee9232d58eb65f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/hub/page-b37995a5580cff45.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/template-1ec3b69918774280.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/meetups/%5Bmeetup%5D/%5B...catchAll%5D/layout-f668b64c362e2d0d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-2e570d792891fb70.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/messages/%5B...catchAll%5D/page-cd5619a2f968fb5f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/participants/%5Bprofile%5D/meet/page-197b0605939c1e0d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/participants/%5Bprofile%5D/mirror/page-2cf732fd3fd38b7f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/%5B...catchAll%5D/page-46978ed4eab5ef91.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/invited/page-83501958da5bbb80.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/participants/page-31e540e01577d85c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/profile/page-c1f72c249f6e212f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/room-participant/page-56097a7f7591916c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/space-participant/page-273d3b9dab631e7e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/spaces/%5B...catchAll%5D/page-1dab63809ec4df4b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/spaces/page-481c1da4846797b2.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/%5B...catchAll%5D/page-68f9c8bd2400011a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-963a05226bad22a4.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/messages/%5Bprofile%5D/conversation/%5B...catchAll%5D/page-c49ca269c70730d5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/%5Bapp%5D/configure/page-fcd089f060c86206.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/google-drive/page-395cd3180d4d50cc.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/manage-apps/page-316986a3d3b3f734.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/notion/layout-5a698ebc81d67c27.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/notion/page-f04bea53afe88ed0.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/page-1b9611a6df371acd.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-0cd542b1bb0273b8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-a0313d991c4a337d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-83ef1b574deb91ae.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/page-212362271d38ad36.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/upload/page-5c0e75d5b377192a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/%5BactionType%5D/page-fce57fafd85f5f3a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/comments/page-cfc1d7c1e7ebbc52.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/page-6418325c2dcbe9b6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/hub/page-a13d5516072143bf.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/page-f00290fdd8300b84.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/contents/page-f1d2b774e32518d2.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/layout-6aa321e167d399ae.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/(settings)/mirror/page-37e13968c9ec3ef1.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/agenda/page-0b9f0531dc35cd5d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/apps/page-239d88cac9a9c878.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-e4ffdea3d5950bad.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-65ca22801aa2de96.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-57f8cb0f946c7d96.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/page-9c043ab290db0b31.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/upload/page-d208d35d532daba5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/%5BblogId%5D/%5BactionType%5D/page-5f1b9b9ef19996a2.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/%5BblogId%5D/page-69b3a0d7b8b331e4.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/page-01054c5d4b0d6f64.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/breakout-rooms/page-a70db7caaece9495.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/contents/page-2fd8f206ee237396.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/files/page-3fd79f43faf9efe7.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/layout/page-62b006e989cfa151.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/mentions/page-76f90b5edb9d365f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/page-3a26b58b57399757.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/participants/page-7a2ea27158b40d4f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/saved/page-64be7656a14f1508.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/stream/%5Bprofile%5D/page-e209ef18a7493508.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/stream/page-736111bc594c29bd.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/mirror/%5BmirrorId%5D/page-733bee64d337fa1a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/page-6ee43b02740d1c8d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/mentions/page-b0fdd0ea64ac6931.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/apps/page-ff980610ca625652.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-f5e706d7db28b0c5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-c7880893aa6ce161.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-ee366f28c5bd7843.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/page-ee7390591d8e892a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/upload/page-2cc2f782ca2b65ee.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/contents/page-301da0a1dae7f9fc.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/mirror/page-8391985fea86d79b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/participants/invite/page-f48365082616d088.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/participants/page-3e81657b00cb3bf8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/saved/page-5c2a0830777711af.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/page-9d7358b868024d44.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/page-a5ba95bf3f6b62d6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/meet/page-f66176f30aa84c1b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/message/page-70ba495a70da7c23.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/page-b70c33e28999c2b7.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/page-644f824d0f698742.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/rooms/page-fb5791161afb9925.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/saved/page-395788eb947d1a4b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/dashboard/page-54caa999454165f8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/invited/page-6d0eba12fc2fc6c8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/market/page-612188088e3bf1c5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/monetize/page-53b8402b22247648.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/profile/page-caeb6804c3b123d6.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/spaces/create-space/page-5f15c7fed1f3105c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/spaces/page-52002de990e179ab.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(room)/room-profile/page-9559bc3b6efc6e32.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/access/page-2e77de466968b8c3.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/events/page-a669ea5ea5fad0a8.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/meetups/page-0039f61bfe1a8a18.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/space-profile/page-f11b5a6437d73413.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/layout-a6d576d47a75f75c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/participants/page-98de7d4c3c49cf7c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/login/page-9b00a09866502f1b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/login/verification/page-7946b9b332651163.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/signup/page-49df51db64eee73e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/signup/verification/page-8bdf5d5726c3b12e.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/%5Bspace%5D/%5Broom%5D/%5B...catchAll%5D/page-e2f919afc5e91e99.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-35456e823db7c38b.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/default-ff3e585bdf718024.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/map/page-aa3e03d64c7e18ef.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/page-42241a88dd558e5a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/user/%5B...catchAll%5D/page-a1b1b5ff8e9c27f9.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/user/page-4e15ad5e5ce3639d.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/layout-66ec206b32cd604a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/map/page-3d22765c55515a86.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/page-b690c240ee529be2.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/guest/page-ac0a00c5154faa31.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/page-58958c1584619906.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/room/page-a61c5ff653a25e74.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/space/page-d2380155837749cf.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/page-fffa006b85634d5c.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/room/page-3350ffe105153702.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/profile/page-238f4d3a8c009fe9.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/viewall/%5BspaceId%5D/page-e6a82e908d54fa8f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/_not-found/page-7e53d513a7b278aa.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/complete-profile/page-078892354fdf2b38.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/join/page-2b0c86a9c36680b5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/layout-77bb300ec04e7411.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/register/page-161206885bc67310.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/verification/page-f1c5958b25b89688.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/account/dashboard/page-7a9622e3c0d2e0f1.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/integration/auth/page-9ad5eea078e0d4ed.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/integration/google-drive/page-f56e70af38c72279.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/integration/notion/page-701cbd52b5ae8874.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/app/layout-94981ab6297a31f1.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/c33a6526-65d71bd1dd1d41a7.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/fcfb803e-c0685ac76100539a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/fd9d1056-5a3775534db6bf8a.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/framework-8e0e0f4a6b83a956.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/main-app-3d81e937c19aa7e5.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/main-bc6f9f5cce194a88.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/pages/_app-3c9ca398d360b709.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/pages/_error-cf5ca766ac8f493f.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/chunks/polyfills-42372ed130431b0a.js",
          revision: "846118c33b2c0e922d7b3a7676f81f6f",
        },
        {
          url: "/_next/static/chunks/webpack-b7210467ad3a4eec.js",
          revision: "ymYypEY2qPQHnJ3nSFTS8",
        },
        {
          url: "/_next/static/css/02976c9fdc836bbf.css",
          revision: "02976c9fdc836bbf",
        },
        {
          url: "/_next/static/css/0bec5b77fdbb204b.css",
          revision: "0bec5b77fdbb204b",
        },
        {
          url: "/_next/static/css/138442bae6875b25.css",
          revision: "138442bae6875b25",
        },
        {
          url: "/_next/static/css/19567056cba6d6ed.css",
          revision: "19567056cba6d6ed",
        },
        {
          url: "/_next/static/css/19d69271510f99ad.css",
          revision: "19d69271510f99ad",
        },
        {
          url: "/_next/static/css/20220a01f96719e7.css",
          revision: "20220a01f96719e7",
        },
        {
          url: "/_next/static/css/2065e156b4f2fa21.css",
          revision: "2065e156b4f2fa21",
        },
        {
          url: "/_next/static/css/20718cae1ce8c865.css",
          revision: "20718cae1ce8c865",
        },
        {
          url: "/_next/static/css/23c1ab4e4358a346.css",
          revision: "23c1ab4e4358a346",
        },
        {
          url: "/_next/static/css/2476391bfb75ba93.css",
          revision: "2476391bfb75ba93",
        },
        {
          url: "/_next/static/css/279c8ca441cfa059.css",
          revision: "279c8ca441cfa059",
        },
        {
          url: "/_next/static/css/2ca4b5e1ce1b8884.css",
          revision: "2ca4b5e1ce1b8884",
        },
        {
          url: "/_next/static/css/31cb0e0a2ddbf319.css",
          revision: "31cb0e0a2ddbf319",
        },
        {
          url: "/_next/static/css/32080de844a97a6f.css",
          revision: "32080de844a97a6f",
        },
        {
          url: "/_next/static/css/3376e08d22630917.css",
          revision: "3376e08d22630917",
        },
        {
          url: "/_next/static/css/363da460cd9a3fb3.css",
          revision: "363da460cd9a3fb3",
        },
        {
          url: "/_next/static/css/3a19720ed8414dd9.css",
          revision: "3a19720ed8414dd9",
        },
        {
          url: "/_next/static/css/3aa0d947772a54cd.css",
          revision: "3aa0d947772a54cd",
        },
        {
          url: "/_next/static/css/3c28a07fea6ad397.css",
          revision: "3c28a07fea6ad397",
        },
        {
          url: "/_next/static/css/498aeebd37444d29.css",
          revision: "498aeebd37444d29",
        },
        {
          url: "/_next/static/css/4f6b39063ece8e39.css",
          revision: "4f6b39063ece8e39",
        },
        {
          url: "/_next/static/css/5ad7d2a1f3728612.css",
          revision: "5ad7d2a1f3728612",
        },
        {
          url: "/_next/static/css/695739b2bc870af3.css",
          revision: "695739b2bc870af3",
        },
        {
          url: "/_next/static/css/6cd314fd35915189.css",
          revision: "6cd314fd35915189",
        },
        {
          url: "/_next/static/css/7330eecb1569ed96.css",
          revision: "7330eecb1569ed96",
        },
        {
          url: "/_next/static/css/769690c2d0d44fdc.css",
          revision: "769690c2d0d44fdc",
        },
        {
          url: "/_next/static/css/76fc293fb66560b2.css",
          revision: "76fc293fb66560b2",
        },
        {
          url: "/_next/static/css/7ede14d10b972f10.css",
          revision: "7ede14d10b972f10",
        },
        {
          url: "/_next/static/css/819ac33f6a717007.css",
          revision: "819ac33f6a717007",
        },
        {
          url: "/_next/static/css/82632fac42379ab9.css",
          revision: "82632fac42379ab9",
        },
        {
          url: "/_next/static/css/82d7c6398f7dbbf0.css",
          revision: "82d7c6398f7dbbf0",
        },
        {
          url: "/_next/static/css/8667b8b8e6a8a0a6.css",
          revision: "8667b8b8e6a8a0a6",
        },
        {
          url: "/_next/static/css/8f8d9bf8ddeb6815.css",
          revision: "8f8d9bf8ddeb6815",
        },
        {
          url: "/_next/static/css/8fa69655ff2ad94f.css",
          revision: "8fa69655ff2ad94f",
        },
        {
          url: "/_next/static/css/8fee0df0e3e4087e.css",
          revision: "8fee0df0e3e4087e",
        },
        {
          url: "/_next/static/css/91a941741d292d37.css",
          revision: "91a941741d292d37",
        },
        {
          url: "/_next/static/css/9ba0d5259ab3b97a.css",
          revision: "9ba0d5259ab3b97a",
        },
        {
          url: "/_next/static/css/a5538bd1900ea813.css",
          revision: "a5538bd1900ea813",
        },
        {
          url: "/_next/static/css/aa2f6cc1439efef9.css",
          revision: "aa2f6cc1439efef9",
        },
        {
          url: "/_next/static/css/b56b34a212a72ad8.css",
          revision: "b56b34a212a72ad8",
        },
        {
          url: "/_next/static/css/b5d75e8e45163cfc.css",
          revision: "b5d75e8e45163cfc",
        },
        {
          url: "/_next/static/css/c6b57d13318f3c24.css",
          revision: "c6b57d13318f3c24",
        },
        {
          url: "/_next/static/css/c6eb155ef279b04d.css",
          revision: "c6eb155ef279b04d",
        },
        {
          url: "/_next/static/css/c9c838fa0ca218ee.css",
          revision: "c9c838fa0ca218ee",
        },
        {
          url: "/_next/static/css/cb6a94492efb7ffa.css",
          revision: "cb6a94492efb7ffa",
        },
        {
          url: "/_next/static/css/d2c34f9c451047cd.css",
          revision: "d2c34f9c451047cd",
        },
        {
          url: "/_next/static/css/d69c1f5df7938763.css",
          revision: "d69c1f5df7938763",
        },
        {
          url: "/_next/static/css/d7b41f7ab3e0789d.css",
          revision: "d7b41f7ab3e0789d",
        },
        {
          url: "/_next/static/css/d99449801b38b33a.css",
          revision: "d99449801b38b33a",
        },
        {
          url: "/_next/static/css/dafe90df1471278a.css",
          revision: "dafe90df1471278a",
        },
        {
          url: "/_next/static/css/daff9cb805780695.css",
          revision: "daff9cb805780695",
        },
        {
          url: "/_next/static/css/e33359ef0e991ff9.css",
          revision: "e33359ef0e991ff9",
        },
        {
          url: "/_next/static/css/e9394411dd8f771c.css",
          revision: "e9394411dd8f771c",
        },
        {
          url: "/_next/static/css/f006062f7b25642f.css",
          revision: "f006062f7b25642f",
        },
        {
          url: "/_next/static/css/f1d676df1029df2b.css",
          revision: "f1d676df1029df2b",
        },
        {
          url: "/_next/static/css/fb6819c4591a61d0.css",
          revision: "fb6819c4591a61d0",
        },
        {
          url: "/_next/static/media/0d580af215996300-s.woff2",
          revision: "1b4e0c906931eba085fd5d104278ae7e",
        },
        {
          url: "/_next/static/media/14254a1c498c2b09-s.woff2",
          revision: "19df4586a39088c1c039fc19a4a2cef5",
        },
        {
          url: "/_next/static/media/26a46d62cd723877-s.woff2",
          revision: "befd9c0fdfa3d8a645d5f95717ed6420",
        },
        {
          url: "/_next/static/media/320d9f5d177d6ec2-s.woff2",
          revision: "edb08e267fa53ebe11118e14d4ab92cb",
        },
        {
          url: "/_next/static/media/3794f505ceb4aef5-s.woff2",
          revision: "e783af02de5a70124d57c22bf74a1bbe",
        },
        {
          url: "/_next/static/media/4036a8cc6ad3520f-s.woff2",
          revision: "9b4446cc7a11fea252f9a2c566dbf07b",
        },
        {
          url: "/_next/static/media/55c55f0601d81cf3-s.woff2",
          revision: "43828e14271c77b87e3ed582dbff9f74",
        },
        {
          url: "/_next/static/media/581909926a08bbc8-s.woff2",
          revision: "f0b86e7c24f455280b8df606b89af891",
        },
        {
          url: "/_next/static/media/6d93bde91c0c2823-s.woff2",
          revision: "621a07228c8ccbfd647918f1021b4868",
        },
        {
          url: "/_next/static/media/80512c49369d7ad3-s.woff2",
          revision: "e9f525ef86eeb6236b3cf0176967e6f1",
        },
        {
          url: "/_next/static/media/97e0cb1ae144a2a9-s.woff2",
          revision: "e360c61c5bd8d90639fd4503c829c2dc",
        },
        {
          url: "/_next/static/media/KaTeX_AMS-Regular.1608a09b.woff",
          revision: "1608a09b",
        },
        {
          url: "/_next/static/media/KaTeX_AMS-Regular.4aafdb68.ttf",
          revision: "4aafdb68",
        },
        {
          url: "/_next/static/media/KaTeX_AMS-Regular.a79f1c31.woff2",
          revision: "a79f1c31",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Bold.b6770918.woff",
          revision: "b6770918",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Bold.cce5b8ec.ttf",
          revision: "cce5b8ec",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Bold.ec17d132.woff2",
          revision: "ec17d132",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Regular.07ef19e7.ttf",
          revision: "07ef19e7",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Regular.55fac258.woff2",
          revision: "55fac258",
        },
        {
          url: "/_next/static/media/KaTeX_Caligraphic-Regular.dad44a7f.woff",
          revision: "dad44a7f",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Bold.9f256b85.woff",
          revision: "9f256b85",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Bold.b18f59e1.ttf",
          revision: "b18f59e1",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Bold.d42a5579.woff2",
          revision: "d42a5579",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Regular.7c187121.woff",
          revision: "7c187121",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Regular.d3c882a6.woff2",
          revision: "d3c882a6",
        },
        {
          url: "/_next/static/media/KaTeX_Fraktur-Regular.ed38e79f.ttf",
          revision: "ed38e79f",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Bold.b74a1a8b.ttf",
          revision: "b74a1a8b",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Bold.c3fb5ac2.woff2",
          revision: "c3fb5ac2",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Bold.d181c465.woff",
          revision: "d181c465",
        },
        {
          url: "/_next/static/media/KaTeX_Main-BoldItalic.6f2bb1df.woff2",
          revision: "6f2bb1df",
        },
        {
          url: "/_next/static/media/KaTeX_Main-BoldItalic.70d8b0a5.ttf",
          revision: "70d8b0a5",
        },
        {
          url: "/_next/static/media/KaTeX_Main-BoldItalic.e3f82f9d.woff",
          revision: "e3f82f9d",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Italic.47373d1e.ttf",
          revision: "47373d1e",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Italic.8916142b.woff2",
          revision: "8916142b",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Italic.9024d815.woff",
          revision: "9024d815",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Regular.0462f03b.woff2",
          revision: "0462f03b",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Regular.7f51fe03.woff",
          revision: "7f51fe03",
        },
        {
          url: "/_next/static/media/KaTeX_Main-Regular.b7f8fe9b.ttf",
          revision: "b7f8fe9b",
        },
        {
          url: "/_next/static/media/KaTeX_Math-BoldItalic.572d331f.woff2",
          revision: "572d331f",
        },
        {
          url: "/_next/static/media/KaTeX_Math-BoldItalic.a879cf83.ttf",
          revision: "a879cf83",
        },
        {
          url: "/_next/static/media/KaTeX_Math-BoldItalic.f1035d8d.woff",
          revision: "f1035d8d",
        },
        {
          url: "/_next/static/media/KaTeX_Math-Italic.5295ba48.woff",
          revision: "5295ba48",
        },
        {
          url: "/_next/static/media/KaTeX_Math-Italic.939bc644.ttf",
          revision: "939bc644",
        },
        {
          url: "/_next/static/media/KaTeX_Math-Italic.f28c23ac.woff2",
          revision: "f28c23ac",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Bold.8c5b5494.woff2",
          revision: "8c5b5494",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Bold.94e1e8dc.ttf",
          revision: "94e1e8dc",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Bold.bf59d231.woff",
          revision: "bf59d231",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Italic.3b1e59b3.woff2",
          revision: "3b1e59b3",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Italic.7c9bc82b.woff",
          revision: "7c9bc82b",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Italic.b4c20c84.ttf",
          revision: "b4c20c84",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Regular.74048478.woff",
          revision: "74048478",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Regular.ba21ed5f.woff2",
          revision: "ba21ed5f",
        },
        {
          url: "/_next/static/media/KaTeX_SansSerif-Regular.d4d7ba48.ttf",
          revision: "d4d7ba48",
        },
        {
          url: "/_next/static/media/KaTeX_Script-Regular.03e9641d.woff2",
          revision: "03e9641d",
        },
        {
          url: "/_next/static/media/KaTeX_Script-Regular.07505710.woff",
          revision: "07505710",
        },
        {
          url: "/_next/static/media/KaTeX_Script-Regular.fe9cbbe1.ttf",
          revision: "fe9cbbe1",
        },
        {
          url: "/_next/static/media/KaTeX_Size1-Regular.e1e279cb.woff",
          revision: "e1e279cb",
        },
        {
          url: "/_next/static/media/KaTeX_Size1-Regular.eae34984.woff2",
          revision: "eae34984",
        },
        {
          url: "/_next/static/media/KaTeX_Size1-Regular.fabc004a.ttf",
          revision: "fabc004a",
        },
        {
          url: "/_next/static/media/KaTeX_Size2-Regular.57727022.woff",
          revision: "57727022",
        },
        {
          url: "/_next/static/media/KaTeX_Size2-Regular.5916a24f.woff2",
          revision: "5916a24f",
        },
        {
          url: "/_next/static/media/KaTeX_Size2-Regular.d6b476ec.ttf",
          revision: "d6b476ec",
        },
        {
          url: "/_next/static/media/KaTeX_Size3-Regular.9acaf01c.woff",
          revision: "9acaf01c",
        },
        {
          url: "/_next/static/media/KaTeX_Size3-Regular.a144ef58.ttf",
          revision: "a144ef58",
        },
        {
          url: "/_next/static/media/KaTeX_Size3-Regular.b4230e7e.woff2",
          revision: "b4230e7e",
        },
        {
          url: "/_next/static/media/KaTeX_Size4-Regular.10d95fd3.woff2",
          revision: "10d95fd3",
        },
        {
          url: "/_next/static/media/KaTeX_Size4-Regular.7a996c9d.woff",
          revision: "7a996c9d",
        },
        {
          url: "/_next/static/media/KaTeX_Size4-Regular.fbccdabe.ttf",
          revision: "fbccdabe",
        },
        {
          url: "/_next/static/media/KaTeX_Typewriter-Regular.6258592b.woff",
          revision: "6258592b",
        },
        {
          url: "/_next/static/media/KaTeX_Typewriter-Regular.a8709e36.woff2",
          revision: "a8709e36",
        },
        {
          url: "/_next/static/media/KaTeX_Typewriter-Regular.d97aaf4a.ttf",
          revision: "d97aaf4a",
        },
        {
          url: "/_next/static/media/a34f9d1faa5f3315-s.p.woff2",
          revision: "d4fe31e6a2aebc06b8d6e558c9141119",
        },
        {
          url: "/_next/static/media/c4a2ca76cbcd952a-s.p.woff2",
          revision: "1645ef0e68c3629802316a12c8dc36a9",
        },
        {
          url: "/_next/static/media/c7128a8004343716-s.woff2",
          revision: "1d1455e6f30163ebeecec95f6e78c131",
        },
        {
          url: "/_next/static/media/ca9e8d8193aed290-s.woff2",
          revision: "06c8635446455bbe6ea905f06e98910c",
        },
        {
          url: "/_next/static/media/df0a9ae256c0569c-s.woff2",
          revision: "d54db44de5ccb18886ece2fda72bdfe0",
        },
        {
          url: "/_next/static/media/flags.3afdda2f.webp",
          revision: "3afdda2f",
        },
        {
          url: "/_next/static/media/flags@2x.5fbe9fc1.webp",
          revision: "5fbe9fc1",
        },
        {
          url: "/_next/static/media/globe.98e105ca.webp",
          revision: "98e105ca",
        },
        {
          url: "/_next/static/media/globe@2x.974df6f8.webp",
          revision: "974df6f8",
        },
        {
          url: "/_next/static/ymYypEY2qPQHnJ3nSFTS8/_buildManifest.js",
          revision: "f511c174b49437365827c49485080eae",
        },
        {
          url: "/_next/static/ymYypEY2qPQHnJ3nSFTS8/_ssgManifest.js",
          revision: "b6652df95db52feb4daf4eca35380933",
        },
        {
          url: "/assets/audio/call.mp3",
          revision: "e71437b004530fd9c39eb1a4d31c30bd",
        },
        {
          url: "/assets/audio/check-speaker.mp3",
          revision: "41600f956eec96b4c1c2cb0b4fd7ab1d",
        },
        {
          url: "/assets/audio/file_example_MP3_700KB.mp3",
          revision: "cdd5a8079dda1acdda848defdd1c256a",
        },
        {
          url: "/assets/audio/notification-beep.mp3",
          revision: "d3e8f1d7a6016b1eeadd5a6fc7264e32",
        },
        {
          url: "/assets/audio/notification.mp3",
          revision: "95623deda981b66e02b99b42dc00535d",
        },
        {
          url: "/assets/files/htmlcheatsheet.pdf",
          revision: "905e90ea9312a2543ab9873c41ec5dff",
        },
        {
          url: "/assets/images/background/Apps-Player-Audio-icon.png",
          revision: "fda2e3175d14a8143d294ad3d747fe7e",
        },
        {
          url: "/assets/images/background/babyjuice.png",
          revision: "aeee9a06e9c117f3c2ae0315ed77cedb",
        },
        {
          url: "/assets/images/background/background.jpg",
          revision: "1fb5490b3d207b3bb9cacac027230aca",
        },
        {
          url: "/assets/images/background/banner.png",
          revision: "40a15f0ac644a11bdbdd0240f54197b7",
        },
        {
          url: "/assets/images/background/cancelled-rocket.svg",
          revision: "93928b0994c67fab72217b7ce5a2d632",
        },
        {
          url: "/assets/images/background/chrome-logho.svg",
          revision: "9fc5430696de1183aeeabeae303da41b",
        },
        {
          url: "/assets/images/background/detail.png",
          revision: "c290b203464348c64636aff0234297fd",
        },
        {
          url: "/assets/images/background/errorWebsite.png",
          revision: "31e7ed8a3f54221c605b4a19bbce6cf1",
        },
        {
          url: "/assets/images/background/fruits.png",
          revision: "20cb81b0f7f859693b1fab738364b43a",
        },
        {
          url: "/assets/images/background/juices.png",
          revision: "5f98c0ee8deefbb4a2e4a26da6ebb789",
        },
        {
          url: "/assets/images/background/large-product-placeholder.webp",
          revision: "cd686d90245d1e96bf9f30d944fd6ee3",
        },
        {
          url: "/assets/images/background/meetup.png",
          revision: "0c5e862786bd57ade738c67077c6ea2a",
        },
        {
          url: "/assets/images/background/music.png",
          revision: "c1824f09bda4aea9d162b8cafd62597e",
        },
        {
          url: "/assets/images/background/person.png",
          revision: "d468f4948c6b89e51cd75b821036152f",
        },
        {
          url: "/assets/images/background/shakes.png",
          revision: "ab5d9d7b65b546a9a223d1e761a1d703",
        },
        {
          url: "/assets/images/background/smoothies.jpg",
          revision: "385ffe62eb194d0d869304f190b2e1e5",
        },
        {
          url: "/assets/images/background/space-cover.png",
          revision: "98a9febd910400ac828a98a9df2220de",
        },
        {
          url: "/assets/images/layout/ActiveSpeaker.svg",
          revision: "ab5e51746f7f43299b1404e263d584e9",
        },
        {
          url: "/assets/images/layout/Gallery.svg",
          revision: "1c8efacaf3fe48f40c50b23d6169a75e",
        },
        {
          url: "/assets/images/layout/LibraryView.svg",
          revision: "c31e29e55aa27fe34baf7f8095ba1662",
        },
        {
          url: "/assets/images/layout/PNP.svg",
          revision: "8ad6d3db8d0886e6c4ed48bbb79d78ae",
        },
        {
          url: "/assets/images/layout/PinnedFocus.svg",
          revision: "e43aab3bbcb32354926af647bcb9c31b",
        },
        {
          url: "/assets/images/layout/Presenter.svg",
          revision: "f34995c28fa3af5719f293da4f83f742",
        },
        {
          url: "/assets/images/layout/PresenterFocus.svg",
          revision: "d3f18760d02b55ceda0574927293d38a",
        },
        {
          url: "/assets/images/layout/Split.svg",
          revision: "e7753758c79aee12713f236a7bf679d7",
        },
        {
          url: "/assets/images/placeholder/blog.png",
          revision: "a9426869dcf94ed058699edce8698c31",
        },
        {
          url: "/assets/images/placeholder/default-user.jpg",
          revision: "f7edf5781a219815346c600a0bdd2f08",
        },
        {
          url: "/assets/images/placeholder/tb_Providerspace.png",
          revision: "47d5c54fd254c626db478f3afefb9b06",
        },
        {
          url: "/assets/images/placeholder/tb_Workspace.png",
          revision: "a1b8dd769cc7197b3a30f8850160ce5f",
        },
        {
          url: "/assets/images/placeholder/tb_communityspace.png",
          revision: "549b0fb938de086108e160c24356bc88",
        },
        {
          url: "/assets/images/placeholder/tb_eventspace.png",
          revision: "00f39f0c344755fa572f081dcf80acea",
        },
        {
          url: "/assets/images/placeholder/user_placeholder.webp",
          revision: "849c29fe823fcbc573db99daf2f5b798",
        },
        {
          url: "/assets/images/placeholder/view.png",
          revision: "7071925477fc3fcd89b2a361b03f509f",
        },
        {
          url: "/assets/images/social/apple.svg",
          revision: "477029f2ac3e6f76c38c91d1f9075fd2",
        },
        {
          url: "/assets/images/social/facebook.svg",
          revision: "e2e4ecae53867fc4cbb0d43911671982",
        },
        {
          url: "/assets/images/social/google.svg",
          revision: "48d6785e717859f8bb0b49d5927748de",
        },
        {
          url: "/assets/images/social/instagram.svg",
          revision: "a0eeda006fad7389b1ef1a4d7b982d3a",
        },
        {
          url: "/assets/images/social/pinterest.svg",
          revision: "5cdf568dfddf0f51ef9c0171b386c796",
        },
        {
          url: "/assets/images/social/twitter.svg",
          revision: "8065ad638fdd309a86acef58697a4acf",
        },
        {
          url: "/assets/images/social/youtube.svg",
          revision: "cefbca6d539d85dcec8e8bda4b05bb29",
        },
        {
          url: "/assets/video/856787-hd_1920_1080_30fps.mp4",
          revision: "5e4d59e426d8da2566603ac070633e7f",
        },
        {
          url: "/fonts/Segoe UI Bold Italic.woff",
          revision: "268e89298b9317286fce66edec9efcea",
        },
        {
          url: "/fonts/Segoe UI Bold.woff",
          revision: "52382539737f4e9913e4bf6b9966bee3",
        },
        {
          url: "/fonts/Segoe UI Italic.woff",
          revision: "347c3ac06f20b6a969fc55e89b37c9c4",
        },
        {
          url: "/fonts/Segoe UI.woff",
          revision: "9a2931180d6b1dc7b33052657eef554b",
        },
        {
          url: "/icons/BigTop-128.png",
          revision: "8dba707e8b827626e7e918a56f4b8eb9",
        },
        {
          url: "/icons/BigTop-144.png",
          revision: "c3a14111ccbe036af231821f198908bd",
        },
        {
          url: "/icons/BigTop-152.png",
          revision: "01a8666c1bebb22e2b26eb46f5cfcd4a",
        },
        {
          url: "/icons/BigTop-16.png",
          revision: "406767c4d895eaef53f09e7bfdf2a95a",
        },
        {
          url: "/icons/BigTop-180.png",
          revision: "3eca87b15e1a8998ccc308f8ef0ac2ea",
        },
        {
          url: "/icons/BigTop-192.png",
          revision: "3f4ddb6ab26fc31df267c2f5e569409d",
        },
        {
          url: "/icons/BigTop-256.png",
          revision: "ee1f8caedea73d51284ae39a3af2c697",
        },
        {
          url: "/icons/BigTop-48.png",
          revision: "d8f407b1f35113415a5cec68fcc111ad",
        },
        {
          url: "/icons/BigTop-512.png",
          revision: "5cd2036ffded25177c543e1630bbb240",
        },
        {
          url: "/icons/BigTop-64.png",
          revision: "a61f1d7618e470dafdfb5febd5871e92",
        },
        {
          url: "/icons/BigTop-72.png",
          revision: "39e397dfa86e04c61b959957dc1ca36d",
        },
        {
          url: "/icons/BigTop-96.png",
          revision: "88bf5dae0c3960365a83bf71968927ba",
        },
        { url: "/icons/Hub.svg", revision: "890765016996537b0731d35ef171828c" },
        {
          url: "/icons/ai-61.svg",
          revision: "60717dd800fa5ec316c227642a5c611b",
        },
        {
          url: "/icons/apple-icon.png",
          revision: "0376e322ec997cb6174d92ceb24fb47e",
        },
        {
          url: "/icons/apps/GoogleDrive.png",
          revision: "e4d346480ad172a2a7a8cb3e9e021a65",
        },
        {
          url: "/icons/apps/docs.png",
          revision: "b1bfe7b9f1228ee3dd1049aa91227a75",
        },
        {
          url: "/icons/apps/forms.png",
          revision: "893291e492f3138b2173ce69cdb1c1c5",
        },
        {
          url: "/icons/apps/pdf-105.svg",
          revision: "45aa986131ebccc4b2a64ff056ebbcac",
        },
        {
          url: "/icons/apps/sheet.png",
          revision: "4850eb545d4a687e0cbc1ab85313d8fb",
        },
        {
          url: "/icons/apps/slides.png",
          revision: "0de0c61819ce91145075055b57401e67",
        },
        {
          url: "/icons/apps/unknown.svg",
          revision: "85400d68e8b94fe7109c8301723026ae",
        },
        {
          url: "/icons/audio.svg",
          revision: "99d1098c01512c6597326b88ec54c7f5",
        },
        {
          url: "/icons/blog.svg",
          revision: "ce68d1dbb187a47e949654844a6c185e",
        },
        {
          url: "/icons/compress-18.svg",
          revision: "e7b12079a61e3d0267450e76cafcf547",
        },
        {
          url: "/icons/excel-79.svg",
          revision: "15b29070d8e32e298d8286c859c26e77",
        },
        {
          url: "/icons/favicon.ico",
          revision: "208a83990d644f16eaa1a5a9bc5bb7cd",
        },
        {
          url: "/icons/gallery.svg",
          revision: "0fbc9d51a07a65f19948f0126793c4a1",
        },
        {
          url: "/icons/html.svg",
          revision: "96150b3c18b2404707835402bfde28df",
        },
        {
          url: "/icons/icon.png",
          revision: "611e503ffb482fa2ce724aeee1f7526c",
        },
        {
          url: "/icons/icon.svg",
          revision: "801c6fdb50964d541a87b53aa442fce6",
        },
        {
          url: "/icons/link.svg",
          revision: "86a659592318fb3161d65e10215b474e",
        },
        {
          url: "/icons/pdf-105.svg",
          revision: "45aa986131ebccc4b2a64ff056ebbcac",
        },
        {
          url: "/icons/ppt-73.svg",
          revision: "a69d185d32625fd98fc05b23b5d389bb",
        },
        {
          url: "/icons/profile_multiple.svg",
          revision: "568a8a81bcfaea18019a58d2b7b3e468",
        },
        {
          url: "/icons/profile_single.svg",
          revision: "edf4d7da3a5f28686022f2e939a00e02",
        },
        { url: "/icons/psd.svg", revision: "1bb5245dc562061999e5f9d54f4f324c" },
        {
          url: "/icons/tagPlus.svg",
          revision: "82d22ab208b884a08bba1d6dae237176",
        },
        {
          url: "/icons/txt-62.svg",
          revision: "847b429f8678bb61bbd3e2ecd39b1192",
        },
        {
          url: "/icons/unknown.svg",
          revision: "85400d68e8b94fe7109c8301723026ae",
        },
        {
          url: "/icons/video.svg",
          revision: "eda5ba5a6bced33f0477994db3091469",
        },
        {
          url: "/icons/web-app-manifest-192x192.png",
          revision: "4d0e67681122cefb89108c3a476df3d6",
        },
        {
          url: "/icons/web-app-manifest-512x512.png",
          revision: "8d743bf45f6731bd36d01958ed7b395a",
        },
        {
          url: "/icons/word-92.svg",
          revision: "6a071627bbf408649b882bfd833537e0",
        },
        { url: "/logo.png", revision: "eba0e8f1a31204c7261518f2b9e160cb" },
        { url: "/logo_dark.svg", revision: "a175b9b0ea1d8175ff27c420f5fec313" },
        {
          url: "/logo_light.svg",
          revision: "139fd2b996ec5a87e7eb4d1e01d61ed5",
        },
        { url: "/manifest.json", revision: "674211dd5b7109667b4a29f6777721bc" },
        { url: "/sw.js", revision: "89e06ab2eb3216173ebca058b22c33e3" },
      ],
      { ignoreURLParametersMatching: [/^utm_/, /^fbclid$/] },
    ),
    e.cleanupOutdatedCaches(),
    e.registerRoute(
      "/",
      new e.NetworkFirst({
        cacheName: "start-url",
        plugins: [
          {
            cacheWillUpdate: async ({ response: e }) =>
              e && "opaqueredirect" === e.type
                ? new Response(e.body, {
                    status: 200,
                    statusText: "OK",
                    headers: e.headers,
                  })
                : e,
          },
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /^https:\/\/fonts\.(?:gstatic)\.com\/.*/i,
      new e.CacheFirst({
        cacheName: "google-fonts-webfonts",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 31536e3 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /^https:\/\/fonts\.(?:googleapis)\.com\/.*/i,
      new e.StaleWhileRevalidate({
        cacheName: "google-fonts-stylesheets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:eot|otf|ttc|ttf|woff|woff2|font.css)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-font-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:jpg|jpeg|gif|png|svg|ico|webp)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-image-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 2592e3 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\/_next\/static.+\.js$/i,
      new e.CacheFirst({
        cacheName: "next-static-js-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\/_next\/image\?url=.+$/i,
      new e.StaleWhileRevalidate({
        cacheName: "next-image",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:mp3|wav|ogg)$/i,
      new e.CacheFirst({
        cacheName: "static-audio-assets",
        plugins: [
          new e.RangeRequestsPlugin(),
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:mp4|webm)$/i,
      new e.CacheFirst({
        cacheName: "static-video-assets",
        plugins: [
          new e.RangeRequestsPlugin(),
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:js)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-js-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 48, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:css|less)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-style-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\/_next\/data\/.+\/.+\.json$/i,
      new e.StaleWhileRevalidate({
        cacheName: "next-data",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:json|xml|csv)$/i,
      new e.NetworkFirst({
        cacheName: "static-data-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ sameOrigin: e, url: { pathname: s } }) =>
        !(!e || s.startsWith("/api/auth/callback") || !s.startsWith("/api/")),
      new e.NetworkFirst({
        cacheName: "apis",
        networkTimeoutSeconds: 10,
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ request: e, url: { pathname: s }, sameOrigin: a }) =>
        "1" === e.headers.get("RSC") &&
        "1" === e.headers.get("Next-Router-Prefetch") &&
        a &&
        !s.startsWith("/api/"),
      new e.NetworkFirst({
        cacheName: "pages-rsc-prefetch",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ request: e, url: { pathname: s }, sameOrigin: a }) =>
        "1" === e.headers.get("RSC") && a && !s.startsWith("/api/"),
      new e.NetworkFirst({
        cacheName: "pages-rsc",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ url: { pathname: e }, sameOrigin: s }) => s && !e.startsWith("/api/"),
      new e.NetworkFirst({
        cacheName: "pages",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ sameOrigin: e }) => !e,
      new e.NetworkFirst({
        cacheName: "cross-origin",
        networkTimeoutSeconds: 10,
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 3600 }),
        ],
      }),
      "GET",
    );
});
