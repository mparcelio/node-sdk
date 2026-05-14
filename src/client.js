import axios from "axios";

export default class Client {
  constructor(apiKey) {
    this.apiKey = apiKey;

    this.http = axios.create({
      baseURL: "https://api.mparcelio.com/v2",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    });
  }

  async get(url, params = {}) {
    const res = await this.http.get(url, { params });
    return res.data;
  }

  async post(url, data = {}) {
    const res = await this.http.post(url, data);
    return res.data;
  }
}