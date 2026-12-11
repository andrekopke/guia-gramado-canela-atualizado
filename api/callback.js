export default async function handler(req, res) {
  const { code } = req.query;
  const response = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: 'https://guiagramadocanela.com.br/api/callback',
    }),
  });
  const data = await response.json();
  const content = `<!doctype html><html><body><script>
    window.opener.postMessage('authorization:github:success:' + JSON.stringify({ token: '${data.access_token}', provider: 'github' }), '*');
    window.close();
  </script></body></html>`;
  res.setHeader('Content-Type', 'text/html');
  res.send(content);
}
