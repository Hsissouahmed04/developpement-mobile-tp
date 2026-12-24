import http from 'node:http';

// Serveur pédagogique : données fictives, en mémoire, sans authentification.
let events = [
  { id: 'e1', titre: 'Atelier React', places: 0 },
  { id: 'e2', titre: 'Design UI', places: 9 },
  { id: 'e3', titre: 'Sécurité mobile', places: 5 },
];
let nextId = 4;
const port = Number(process.env.PORT || 3000);
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store' });
  res.end(status === 204 ? undefined : JSON.stringify(data));
}
async function body(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (Buffer.byteLength(text) > 16384) throw new Error('Corps trop grand');
  }
  return JSON.parse(text);
}
function validTitre(t) { return typeof t === 'string' && t.trim().length > 0 && t.trim().length <= 80; }
function validPlaces(p) { return Number.isInteger(p) && p >= 0 && p <= 1000; }
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const method = req.method;
    const match = /^\/evenements\/([^/]+)$/.exec(url.pathname);
    if (url.pathname === '/evenements') {
      if (method === 'GET') {
        const dispo = url.searchParams.get('disponible');
        return send(res, 200, dispo === 'true' ? events.filter(e => e.places > 0) : events);
      }
      if (method === 'POST') {
        const d = await body(req);
        if (!d || !validTitre(d.titre) || !validPlaces(d.places)) return send(res, 400, { erreur: 'Données invalides' });
        const e = { id: `e${nextId++}`, titre: d.titre.trim(), places: d.places };
        events.push(e);
        res.setHeader('Location', `/evenements/${e.id}`);
        return send(res, 201, e);
      }
      res.setHeader('Allow', 'GET, POST');
      return send(res, 405, { erreur: 'Méthode non autorisée' });
    }
    if (match) {
      const id = decodeURIComponent(match[1]);
      const i = events.findIndex(e => e.id === id);
      if (i < 0) return send(res, 404, { erreur: 'Événement introuvable' });
      if (method === 'GET') return send(res, 200, events[i]);
      if (method === 'PATCH') {
        const d = await body(req);
        if (!d || !validPlaces(d.places)) return send(res, 400, { erreur: 'Places invalides' });
        events[i] = { ...events[i], places: d.places };
        return send(res, 200, events[i]);
      }
      if (method === 'DELETE') {
        events.splice(i, 1);
        return send(res, 204);
      }
      res.setHeader('Allow', 'GET, PATCH, DELETE');
      return send(res, 405, { erreur: 'Méthode non autorisée' });
    }
    return send(res, 404, { erreur: 'Route inconnue' });
  } catch (e) {
    if (!res.headersSent) send(res, 400, { erreur: 'Requête invalide' });
    else res.end();
  }
});
server.listen(port, '0.0.0.0', () => console.log(`CampusAPI : port ${port}`));
