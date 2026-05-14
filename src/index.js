import Client from "./client.js";
import Tracking from "./resources/tracking.js";
import Carriers from "./resources/carriers.js";
import Webhooks from "./resources/webhooks.js";

export default class MParcelio {
  constructor(apiKey) {
    this.client = new Client(apiKey);

    this.tracking = new Tracking(this.client);
    this.carriers = new Carriers(this.client);
    this.webhooks = new Webhooks(this.client);
  }
}