import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const REQUIRED_FIELDS = ['clientName', 'clientEmail', 'date', 'time'];

export default class BookingManager {
  #filePath;

  constructor(filePath = path.resolve('src/data/bookings.json')) {
    this.#filePath = filePath;
  }

  async #readFile() {
    try {
      const content = await fs.readFile(this.#filePath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }

  async #writeFile(bookings) {
    await fs.writeFile(this.#filePath, JSON.stringify(bookings, null, 2), 'utf-8');
  }

  async createBooking(bookingData) {
    const missingFields = REQUIRED_FIELDS.filter(
      (field) => bookingData?.[field] === undefined || bookingData?.[field] === ''
    );

    if (missingFields.length > 0) {
      throw new Error(`Reserva incompleta: faltan los campos: ${missingFields.join(', ')}`);
    }

    const newBooking = {
      id: randomUUID(),
      clientName: bookingData.clientName,
      clientEmail: bookingData.clientEmail,
      date: bookingData.date,
      time: bookingData.time,
      status: bookingData.status ?? 'pending',
      services: Array.isArray(bookingData.services) ? bookingData.services : [],
    };

    const bookings = await this.#readFile();
    bookings.push(newBooking);
    await this.#writeFile(bookings);

    return newBooking;
  }

  async getBookingById(id) {
    const bookings = await this.#readFile();
    return bookings.find((b) => b.id === id) ?? null;
  }

  async addServiceToBooking(bookingId, serviceId) {
    const bookings = await this.#readFile();
    const index = bookings.findIndex((b) => b.id === bookingId);

    if (index === -1) return null;

    const booking = bookings[index];
    const existingEntry = booking.services.find((s) => s.service === serviceId);

    if (existingEntry) {
      existingEntry.quantity += 1;
    } else {
      booking.services.push({ service: serviceId, quantity: 1 });
    }

    await this.#writeFile(bookings);

    return booking;
  }
}