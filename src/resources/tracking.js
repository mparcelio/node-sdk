export default class Tracking {
  constructor(client) {
    this.client = client;
  }

  track(trackingNumber, params = {}) {
    return this.client.get(`/track/${trackingNumber}`, params);
  }

  batch(trackingNumbers) {
    return this.client.post(`/track/batch`, {
      tracking_numbers: trackingNumbers,
    });
  }

  detect(trackingNumber) {
    return this.client.post(`/detect`, {
      tracking_number: trackingNumber,
    });
  }
}