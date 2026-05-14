export default class Webhooks {
  constructor(client) {
    this.client = client;
  }

  create(data) {
    return this.client.post(`/webhooks`, data);
  }
}