// Sends http:// visitors to https://. Everything else is served from public/.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && url.hostname === 'aamirafaruquimd.com') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
