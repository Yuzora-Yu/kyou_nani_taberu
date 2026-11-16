const BASE_PATH = '/tools/kyou-nani-taberu';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== BASE_PATH && !url.pathname.startsWith(BASE_PATH + '/')) {
      return new Response('Not found', { status: 404 });
    }

    const assetPath = url.pathname.slice(BASE_PATH.length);
    if (assetPath === '/' || assetPath === '/index.html') {
      url.pathname = BASE_PATH;
      return Response.redirect(url.href, 308);
    }

    url.pathname = assetPath || '/';
    return env.ASSETS.fetch(new Request(url, request));
  }
};
