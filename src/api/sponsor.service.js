import API_URL from "./config.js";

const getErrorMessage = (code) => {
  const messages = {
    401: "Não está autorizado a executar esta ação!",
    406: "Ação não aceitável. Verifique se preencheu bem todos os campos!",
    409: "Já existe um utilizador com este username!"
  };
  return messages[code] || `Mensagem desconhecida:${code}`;
};

const request = async (endpoint, method, token, body) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (response.ok) {
    return response.json();
  }
  throw new Error(getErrorMessage(response.status));
};

export const sponsorService = {
  getSponsors: (token) => request("/sponsors", "GET", token),
  addSponsor: (token, payload) => request("/sponsors", "POST", token, payload),
  editSponsor: (token, payload) => request(`/sponsors/${payload._id}`, "PUT", token, payload),
  removeSponsor: (token, id) => request(`/sponsors/${id}`, "DELETE", token)
};

export default sponsorService;