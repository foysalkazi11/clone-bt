if (!self.define) {
  let e,
    s = {};
  const a = (a, i) => (
    (a = new URL(a + ".js", i).href),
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
  self.define = (i, t) => {
    const c =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (s[c]) return;
    let n = {};
    const r = (e) => a(e, c),
      u = { module: { uri: c }, exports: n, require: r };
    s[c] = Promise.all(i.map((e) => u[e] || r(e))).then((e) => (t(...e), n));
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
          url: "/_next/static/chunks/1130-49a7eda5a28195a0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1176-229e4679709c1bf5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1213.7b0c64c33d506269.js",
          revision: "7b0c64c33d506269",
        },
        {
          url: "/_next/static/chunks/1268-3dd95e459abaa02b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1285-4f15a35fdd73151e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1291-561889b7b30c6032.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1427-58004b1af30a2570.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/144d3bae-70128a320d4a979a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/149-19e3f33cce31bf5a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1631-1bad7a15223b2d5c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1651-d5607287f052b8a6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/1727-7b3e7802128fb05c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2344-0a6c1a2477c62ca2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2348-c3385e1d42d1849f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2361-226e8d2c07ca86ef.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2394-3602b4cef763e74c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2467-e90791ed9d653830.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2676-08e5a0731a1607d3.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2679-3c4c71fc0cc1670c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/2847-5df3ed2f89ece5f0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3040-7fb6bab384ed4c67.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3041-98f1ba8a5efad744.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/318-23ae8619365c1296.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3342-6533fbdf8a9a8016.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3350-96a215b4ca1b7c82.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3404-9dc6da42012c578b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3464-6de377b22afb5f2d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3555-b88a1453e0ee4401.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3587-11c4fb4040aeae59.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3823-31115ec83fb5ed79.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3908-736f04cba553ffca.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/391-5d77073f1699da24.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3920-549b390f67f16733.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3962-c77c6fad44bf5239.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/3994-06f3e0588b777efe.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4091-b25417221d4ecdfc.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4171-81f93f72b81fbaf2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/420-0ad8a3374bb4e1a6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4213-60a62191e1a4acbd.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4219-ceee055f0b9b7b97.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4379-33fbda9238af038d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/447-650f07498097f76a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4509-0152ac8162d85b01.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4582-de570d6e1901eb47.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4850-256bed27c68e60a4.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/490-41cff6a1dbce17e2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/4937-a1962d5ef63ac124.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/5077-698c93c8112cd2c8.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/5159-3290c2fc7efcc4a4.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/5394-8b20dc4e8ef3537c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/54a60aa6-4484d62440238887.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/5674-924ca23d1c257f41.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/5981-76be50675b309f64.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/600-9f288ba6ed9f481b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6086-8c08bcc4955bbe48.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/61-df0234cb99eabcc6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6128-c9ff185e92ed8e9f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6145-5be40cf9265107d6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6272-7ffcb56a753825d9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/62e89220-b0a7a99828e47047.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6386-c9dae2625b558618.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6436-ae19fc2bdd9d0833.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6618-d8d16db250f3f5a5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6663-faf8593d5bcda326.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6678-a90fd1ef293e6c31.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6690-b70960829080c10a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/67e56481-71058bbc699f0182.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6859-52c75caf7d5a573e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6869-96ac7623156f806b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6971-19011a73a969356f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/6997-0c5d85d7038451dc.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/704-f8712d811a38c221.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7061-67a1876b48dff6cc.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/70e0d97a-48632753ce239fb9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7149-33e4f0268a728574.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7287-a6583fb247fb64ca.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7428-ec247893c983b22d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7458-e07e80add557a6b6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7598-5a4b330d962bb91e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7600-eca2932fc73bbf59.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7648-9f7035b9e718d733.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7853-f77ff4c6ac185fa1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7895-5c9e6bf315acfd22.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7937-cd3ff4feca7d3327.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/7965-55a8fa97add4e9f6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/802-12fd5e40a15c18e1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8028-1f8d4cc72953469a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8095-a526f65a7acb5cad.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8118-ee7320199a192b6d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8126-15e9482ecd9b31a6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8135-3e96ee0a905994ed.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8158-4a46df2ed6c69acb.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8423-5841f9659c671a11.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8461-fe7087dc440c701f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8589-b2e0e6fd1c09b6f3.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8750-bc8c525bb3d81ff7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8786-b7463c4e0f1db684.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/8b972f87-61967597d1d816d7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9012-e05527b44993939d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9118-b4f0650ec0d2b18a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9208-97a3c2002d60827e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9214-0c55cb869d7499f0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/933-4504000a170e40bd.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9415-9e9719f5f1bc7cd1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9500-a0196466f8b3da83.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9501-833df90111068353.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9519-6623e5c737ff0308.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9820-11fcafc81dfe09be.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/9902-217c954833bc168f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/%5B...catchAll%5D/page-07f4163bd716a6f7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/google-drive/page-5aaad3e7fe54baa1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/notion/loading-2028025dc17d0a58.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/apps/notion/page-8f7b6de9781f86a0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/%5BactionType%5D/page-01e808b786f47250.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/layout-e8574b7ea80116ba.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/%5BblogId%5D/page-a2c2c1b7d2650b0c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/blogs/hub/page-b6eed2d9e33906b0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/(library)/template-1ec3b69918774280.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/meetups/%5Bmeetup%5D/%5B...catchAll%5D/layout-f668b64c362e2d0d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-73936ecd7bb8351e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/messages/%5B...catchAll%5D/page-601cdb409fd2ef77.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/participants/%5Bprofile%5D/meet/page-197b0605939c1e0d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/participants/%5Bprofile%5D/mirror/page-5379c4799118e133.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/%5B...catchAll%5D/page-7dcf390f36d71a52.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/blogs/page-b64635ee0329b30d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/invited/page-6069563fde138744.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/participants/page-2d2e681b59d56c6a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/profile/page-c631f61d0b429237.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/room-participant/page-b21eca418525718c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/space-participant/page-59939763e6e00412.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/spaces/%5B...catchAll%5D/page-25985a2ab1dd6103.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@center/settings/spaces/page-415b8231a47a5538.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/%5B...catchAll%5D/page-ef76e513197c521b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-bb71717b0233833b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/@sidemenu/messages/%5Bprofile%5D/conversation/%5B...catchAll%5D/page-9d6352644fefbb17.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/%5Bapp%5D/configure/page-f20be591bf9be6cf.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/google-drive/page-bd075888b6fa2b02.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/manage-apps/page-d7c5a038e99660b2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/notion/layout-46bd494bd635c165.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/notion/page-bc9f33f50299f4d1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/apps/page-df257f0fbd7ba7b0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-ad546ea3e080fa93.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-dc4b1e9724b3e4c7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-d3c35ca979d38c9b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/page-3565c38f19026f18.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/archive/%5BarchiveId%5D/upload/page-8715c132232bb3ed.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/%5BactionType%5D/page-0180fddf20f2673c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/comments/page-a3a3c173e42c559b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/%5BblogId%5D/page-ddeb42b54fc6ed9c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/hub/page-09494d38f672b82c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/blogs/page-ba3e3b70b4fe6fd9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/contents/page-efc826e48bb8a933.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/layout-034088d48391730b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/(settings)/mirror/page-9fe89943eeb7dcb0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/agenda/page-54e660bdd620a819.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/apps/page-622b9747024146c4.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-d9189c83496018d6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-63870c20ecbda28c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-5fd0d4f35bae8f80.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/page-b38006f6b380c983.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/archive/%5BarchiveId%5D/upload/page-a4dd55fe36f726b8.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/%5BblogId%5D/%5BactionType%5D/page-aae4612a79906523.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/%5BblogId%5D/page-70d3af8e154e77b2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/blogs/page-27803541d0fa9ed5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/breakout-rooms/page-56b43d447d1d92b5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/contents/page-d51af7485ffd9040.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/files/page-430d2fd360133bbd.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/layout/page-7d10e318c64475da.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/mentions/page-7c1581246527b899.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/page-c61754e6736ff7b5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/participants/page-aaf0082cfa60b795.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/saved/page-d37f3c5efcf3907a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/stream/%5Bprofile%5D/page-b2fed988b7cbc3d5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/stream/page-ff13989935ecee45.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/mirror/%5BmirrorId%5D/page-3840486d09b72327.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/meetups/page-408134bfa46702de.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/mentions/page-378958e0d233bb4a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/apps/page-eef9ee501f77e0c6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/comments/%5BmediaId%5D/page-cfa2f03df4e61f6d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/details/%5BmediaId%5D/page-2d6a134bfab52e01.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/edit/%5BmediaId%5D/page-ee0c0b2eb0477f67.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/page-d0aefab22c36941d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/archive/%5BarchiveId%5D/upload/page-2ff939433a313859.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/contents/page-71be2b464fdb4c2c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/mirror/page-64fb1b6988641e0f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/participants/invite/page-22f30648cd5dfc08.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/participants/page-cd45159b689dd855.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/conversation/saved/page-b4433b61f53f1483.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/%5Bprofile%5D/page-4101a7d1a6f64601.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/messages/page-ec98a2e8c5dff760.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/meet/page-95b736bc5f2dd693.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/message/page-3a4247a3a54bb6d1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/%5Bprofile%5D/page-4e7a7fe518a563bd.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/participants/page-daf53b026eccca4b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/rooms/page-812f8e6a720103f9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/saved/page-ee78a7f7565c55ce.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/blogs/page-9e7c776cb0cab51c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/dashboard/page-d878f5ab7fe12dd0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/invited/page-64749ecc35a29b91.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/market/page-735e7adbb0fc1403.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/monetize/page-6fc1676d604d91cf.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/profile/page-c94820893f407993.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/spaces/create-space/page-6299ed692038b88e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(hub)/spaces/page-0e04f37934940429.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(room)/room-profile/page-fb02afe5f292731d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/access/page-d35b94cf957c63ae.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/events/page-93c99ca79ad2c4b9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/meetups/page-e3d31bf795cbbb5e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/(space)/space-profile/page-dfe1b0268421c340.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/layout-a6d576d47a75f75c.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/%5Bspace%5D/%5Broom%5D/settings/participants/page-8cccc4ecf749d3e3.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/login/page-4ae8e15d7bb06d6a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/login/verification/page-810cc2b09f98e39f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/signup/page-8a9fcaf3875537d0.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/(auth)/signup/verification/page-905f5afb72fdbfe6.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/%5Bspace%5D/%5Broom%5D/%5B...catchAll%5D/page-30422031603f62c2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/%5Bspace%5D/%5Broom%5D/meetups/%5Bmeetup%5D/%5B...catchAll%5D/page-1da49f444b36f50b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/default-0298198615ff77d1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/map/page-0c2e9b1800ac9ec9.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/page-8e6d204a3aade963.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/user/%5B...catchAll%5D/page-cc5084bc48173bc2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/@header/user/page-4a0252a739f37da3.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/layout-c269b7d110119ff2.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/map/page-0f31bcf54997e57b.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/page-dab5526db97ea85e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/guest/page-b36b1f47c2a973d5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/page-42da64aae3297f0d.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/room/page-19964d585a3ec6da.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/meetup/space/page-391c556d7485a43f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/page-f3d4c87a63175af1.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/invite/room/page-406d43d722ff8c3e.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/user/profile/page-a55d0d08e9936b6f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/%5Btenant%5D/viewall/%5BspaceId%5D/page-87c1b61440ac0d4a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/_not-found/page-7e53d513a7b278aa.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/complete-profile/page-84f7402a7e148667.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/join/page-5155fd20eb893dd7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/layout-77bb300ec04e7411.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/register/page-c456c73adf81c8f3.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/(auth)/verification/page-df7c2df429f77da7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/account/dashboard/page-32448db43873565a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/embed/blog/page-bc2a52ea64490592.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/integration/auth/page-34f5d7de4fe3ce85.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/integration/google-drive/page-0c771016178d47aa.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/integration/notion/page-320a52180bbfc2db.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/app/layout-4cf6aaec68c23465.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/c33a6526-65d71bd1dd1d41a7.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/fcfb803e-c0685ac76100539a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/fd9d1056-5a3775534db6bf8a.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/framework-8e0e0f4a6b83a956.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/main-43eb806abce7fe84.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/main-app-3d81e937c19aa7e5.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/pages/_app-3c9ca398d360b709.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/pages/_error-cf5ca766ac8f493f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/chunks/polyfills-42372ed130431b0a.js",
          revision: "846118c33b2c0e922d7b3a7676f81f6f",
        },
        {
          url: "/_next/static/chunks/webpack-c567a8ac4049dd6f.js",
          revision: "qZ4YJLjirVPfIutlMVUHc",
        },
        {
          url: "/_next/static/css/02976c9fdc836bbf.css",
          revision: "02976c9fdc836bbf",
        },
        {
          url: "/_next/static/css/07e34731ec2a0cab.css",
          revision: "07e34731ec2a0cab",
        },
        {
          url: "/_next/static/css/0b92afd14911e2d8.css",
          revision: "0b92afd14911e2d8",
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
          url: "/_next/static/css/20220a01f96719e7.css",
          revision: "20220a01f96719e7",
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
          url: "/_next/static/css/2aef2f39ff86615d.css",
          revision: "2aef2f39ff86615d",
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
          url: "/_next/static/css/34c7c073c75c0025.css",
          revision: "34c7c073c75c0025",
        },
        {
          url: "/_next/static/css/3541a1f03a2e70a3.css",
          revision: "3541a1f03a2e70a3",
        },
        {
          url: "/_next/static/css/37b788d35dd98493.css",
          revision: "37b788d35dd98493",
        },
        {
          url: "/_next/static/css/39071d842da79085.css",
          revision: "39071d842da79085",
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
          url: "/_next/static/css/51cd6cffb412d9b0.css",
          revision: "51cd6cffb412d9b0",
        },
        {
          url: "/_next/static/css/5399f3fdee8a7826.css",
          revision: "5399f3fdee8a7826",
        },
        {
          url: "/_next/static/css/5817fcd23618ae60.css",
          revision: "5817fcd23618ae60",
        },
        {
          url: "/_next/static/css/5ad7d2a1f3728612.css",
          revision: "5ad7d2a1f3728612",
        },
        {
          url: "/_next/static/css/5cb183cd1e72aba9.css",
          revision: "5cb183cd1e72aba9",
        },
        {
          url: "/_next/static/css/60d00ea24a84ec2b.css",
          revision: "60d00ea24a84ec2b",
        },
        {
          url: "/_next/static/css/62c516b3352cce78.css",
          revision: "62c516b3352cce78",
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
          url: "/_next/static/css/6f5a388ebeeb9022.css",
          revision: "6f5a388ebeeb9022",
        },
        {
          url: "/_next/static/css/71d4c0fcd7a49901.css",
          revision: "71d4c0fcd7a49901",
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
          url: "/_next/static/css/7992b563fd878d84.css",
          revision: "7992b563fd878d84",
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
          url: "/_next/static/css/824e1ba6b2c66947.css",
          revision: "824e1ba6b2c66947",
        },
        {
          url: "/_next/static/css/82d7c6398f7dbbf0.css",
          revision: "82d7c6398f7dbbf0",
        },
        {
          url: "/_next/static/css/82f015da04ff77a4.css",
          revision: "82f015da04ff77a4",
        },
        {
          url: "/_next/static/css/8667b8b8e6a8a0a6.css",
          revision: "8667b8b8e6a8a0a6",
        },
        {
          url: "/_next/static/css/8e667b1bc440576d.css",
          revision: "8e667b1bc440576d",
        },
        {
          url: "/_next/static/css/8fa69655ff2ad94f.css",
          revision: "8fa69655ff2ad94f",
        },
        {
          url: "/_next/static/css/91a941741d292d37.css",
          revision: "91a941741d292d37",
        },
        {
          url: "/_next/static/css/957fb250565a560a.css",
          revision: "957fb250565a560a",
        },
        {
          url: "/_next/static/css/9ba0d5259ab3b97a.css",
          revision: "9ba0d5259ab3b97a",
        },
        {
          url: "/_next/static/css/9c38ff88818f393a.css",
          revision: "9c38ff88818f393a",
        },
        {
          url: "/_next/static/css/9e5f0819929659bd.css",
          revision: "9e5f0819929659bd",
        },
        {
          url: "/_next/static/css/9fba89a7e25d9331.css",
          revision: "9fba89a7e25d9331",
        },
        {
          url: "/_next/static/css/a80c949f9f532e83.css",
          revision: "a80c949f9f532e83",
        },
        {
          url: "/_next/static/css/b1f849afaff188a1.css",
          revision: "b1f849afaff188a1",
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
          url: "/_next/static/css/b6bb4ffa8833821b.css",
          revision: "b6bb4ffa8833821b",
        },
        {
          url: "/_next/static/css/bb7a52725ef981b2.css",
          revision: "bb7a52725ef981b2",
        },
        {
          url: "/_next/static/css/bd91bda037b98380.css",
          revision: "bd91bda037b98380",
        },
        {
          url: "/_next/static/css/c18a424495fae18a.css",
          revision: "c18a424495fae18a",
        },
        {
          url: "/_next/static/css/c6b57d13318f3c24.css",
          revision: "c6b57d13318f3c24",
        },
        {
          url: "/_next/static/css/c82f732eb6d4919a.css",
          revision: "c82f732eb6d4919a",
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
          url: "/_next/static/css/d64f478ec56da1b9.css",
          revision: "d64f478ec56da1b9",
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
          url: "/_next/static/css/da22922c0866cde9.css",
          revision: "da22922c0866cde9",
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
          url: "/_next/static/css/db0585db031a7dbb.css",
          revision: "db0585db031a7dbb",
        },
        {
          url: "/_next/static/css/e0c2aa0a5ae75b6e.css",
          revision: "e0c2aa0a5ae75b6e",
        },
        {
          url: "/_next/static/css/e1779a5ea0b0958b.css",
          revision: "e1779a5ea0b0958b",
        },
        {
          url: "/_next/static/css/e33359ef0e991ff9.css",
          revision: "e33359ef0e991ff9",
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
          url: "/_next/static/css/f3047a05fe8926f8.css",
          revision: "f3047a05fe8926f8",
        },
        {
          url: "/_next/static/css/fb6819c4591a61d0.css",
          revision: "fb6819c4591a61d0",
        },
        {
          url: "/_next/static/css/fce39d313393d136.css",
          revision: "fce39d313393d136",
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
          url: "/_next/static/qZ4YJLjirVPfIutlMVUHc/_buildManifest.js",
          revision: "f511c174b49437365827c49485080eae",
        },
        {
          url: "/_next/static/qZ4YJLjirVPfIutlMVUHc/_ssgManifest.js",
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
