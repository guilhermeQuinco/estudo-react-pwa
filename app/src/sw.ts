import { NavigationRoute, registerRoute, Route } from "workbox-routing";
import { cleanupOutdatedCaches, precacheAndRoute } from "workbox-precaching";
import { CacheFirst, NetworkFirst, NetworkOnly } from "workbox-strategies";
import { BackgroundSyncPlugin } from "workbox-background-sync";

declare let self: ServiceWorkerGlobalScope;

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

// @ts-expect-error: skipWaiting is available in service worker context
self.skipWaiting();

//cache images
const imageRoute = new Route(
  ({ request, sameOrigin }) => {
    return sameOrigin && request.destination === "image";
  },
  new CacheFirst({
    cacheName: "images",
  })
);

registerRoute(imageRoute);

// cache api calls
const fetchProductsRoute = new Route(
  ({ request }) => {
    return request.url === "http://10.0.2.2:8000/product";
  },
  new NetworkFirst({
    cacheName: "api/fetch-tasks",
  })
);

registerRoute(fetchProductsRoute);

// cache navigation

const navigationRoute = new NavigationRoute(
  new NetworkFirst({
    cacheName: "naviagtion",
    networkTimeoutSeconds: 3,
  })
);

registerRoute(navigationRoute);

//background sync
const bgSyncPlugin = new BackgroundSyncPlugin("backgroundSyncQueue", {
  maxRetentionTime: 24 * 60,
});

const productSubmitRoute = new Route(
  ({ request }) => {
    return request.url === "http://10.0.2.2:8000/product/create";
  },
  new NetworkOnly({
    plugins: [bgSyncPlugin],
  }),
  "POST"
);

registerRoute(productSubmitRoute);
