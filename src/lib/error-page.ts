export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Erro ao carregar | RM Tech Solutions</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#1C120C" />
    <style>
      body { font: 15px/1.6 system-ui, -apple-system, sans-serif; background: #1c120c; color: #faf5ee; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; background: #261911; border: 2px solid #442e21; border-radius: 0.75rem; box-shadow: 6px 6px 0 0 #d97706; }
      .kicker { font: 600 0.75rem/1 ui-monospace, monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #d97706; margin: 0 0 0.75rem; }
      h1 { font-size: 1.35rem; margin: 0 0 0.5rem; }
      p { color: #d6c7b8; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.6rem 1.15rem; border-radius: 0.375rem; font: 600 0.875rem/1.2 inherit; cursor: pointer; text-decoration: none; border: 2px solid #442e21; }
      .primary { background: #d97706; color: #1c120c; }
      .secondary { background: #1c120c; color: #faf5ee; }
    </style>
  </head>
  <body>
    <div class="card">
      <p class="kicker">// RM Tech Solutions</p>
      <h1>Não foi possível carregar esta página</h1>
      <p>Ocorreu uma falha temporária do nosso lado. Você pode tentar novamente ou voltar para o início.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Tentar novamente</button>
        <a class="secondary" href="/">Ir para o início</a>
      </div>
    </div>
  </body>
</html>`;
}
