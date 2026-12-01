// Função do app Fluxo Mensal.
//
// A emissão antiga (webservice da prefeitura de Fortaleza, padrão ABRASF) foi
// desligada: desde novembro/2026 as NFS-e da empresa são emitidas no Emissor
// Nacional (www.nfse.gov.br). A passagem aberta para a API da Anthropic também
// foi removida, porque o app não a usa e ela permitia que qualquer site gastasse
// a chave da conta.
//
// A emissão pelo Emissor Nacional será adicionada aqui numa próxima etapa, com
// o certificado guardado fora do banco de dados do app.

const ORIGENS_PERMITIDAS = [
  "https://fluxomensalmunck.netlify.app",
  "https://main--fluxomensalmunck.netlify.app"
];

exports.handler = async function (event) {
  const origem = event.headers && (event.headers.origin || event.headers.Origin);
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": ORIGENS_PERMITIDAS.includes(origem) ? origem : ORIGENS_PERMITIDAS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };

  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method Not Allowed" }) };

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch (e) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  if (body.action === "emitir_nfse") {
    return {
      statusCode: 200, headers,
      body: JSON.stringify({
        ok: false,
        error: "Emissão pelo app desativada: desde novembro/2026 as notas são emitidas no Emissor Nacional (nfse.gov.br)."
      })
    };
  }

  return { statusCode: 404, headers, body: JSON.stringify({ error: "Ação desconhecida" }) };
};
