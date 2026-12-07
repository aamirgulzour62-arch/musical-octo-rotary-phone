export async function onRequest(context) {
  const request = context.request;
  const userAgent = request.headers.get('user-agent') || '';

  // 1. Check for Social Media Crawlers / Bots
  const isSocialBot = /facebookexternalhit|Facebot|Twitterbot|Pinterest|LinkedInBot|WhatsApp|TelegramBot/i.test(userAgent);

  if (isSocialBot) {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>
    <meta property="og:title" content="😍🎧🎬">
    <meta property="og:description" content="">
    <meta property="og:image" content="https://raw.githubusercontent.com/rehanqadirzr-alt/zawa/refs/heads/main/zonetone3.jpg?_gsw=L6bDk_Skj4BUjqhbBT853n-0_5LFa3Jda4kV4w87R4A">
    <meta property="og:url" content="https://www.google.com">
    <meta property="og:type" content="website">
</head>
<body>
</body>
</html>`;

    return new Response(htmlContent, {
      headers: { 'content-type': 'text/html;charset=UTF-8' },
    });
  }

  // 2. Check for Mobile Users
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  if (isMobile) {
    return Response.redirect("https://racialburgerdiverse.com/c5SUdWk/sRLkR6/4zf-HzC9JFjAq-2qk5T/7-9qEy49a4eAzKL/Nwi0Ox/cGe3xtffVJCaUiY/mRo8-ErFBLMzx9Mtlaj/tj4/fQ3wqflaR6w/LlSjv-XpvGS/3R9HXwLydKJI5Y/q3Z", 302);
  } else {
    return Response.redirect("https://www.google.com", 302);
  }
}
