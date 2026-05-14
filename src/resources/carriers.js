export default class Carriers {
  constructor(client) {
    this.client = client;
  }

  list(params = {}) {
    return this.client.get(`/carriers`, params);
  }
}