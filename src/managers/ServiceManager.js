import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const REQUIRED_FIELDS = ['name', 'description', 'duration', 'price', 'category', 'available'];

export default class ServiceManager {
  #filePath;

  constructor(filePath = path.resolve('src/data/services.json')) {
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

  async #writeFile(services) {
    await fs.writeFile(this.#filePath, JSON.stringify(services, null, 2), 'utf-8');
  }

  async getServices() {
    return this.#readFile();
  }

  async getServiceById(id) {
    const services = await this.#readFile();
    return services.find((s) => s.id === id) ?? null;
  }

  async addService(serviceData) {
    const missingFields = REQUIRED_FIELDS.filter(
      (field) => serviceData?.[field] === undefined || serviceData?.[field] === ''
    );

    if (missingFields.length > 0) {
      throw new Error(`Servicio incompleto: faltan los campos: ${missingFields.join(', ')}`);
    }

    const newService = {
      id: randomUUID(),
      name: serviceData.name,
      description: serviceData.description,
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category,
      available: serviceData.available,
    };

    const services = await this.#readFile();
    services.push(newService);
    await this.#writeFile(services);

    return newService;
  }

  async updateService(id, updatedData) {
    const services = await this.#readFile();
    const index = services.findIndex((s) => s.id === id);

    if (index === -1) return null;

    const { id: _ignoredId, ...safeData } = updatedData ?? {};

    services[index] = { ...services[index], ...safeData, id: services[index].id };
    await this.#writeFile(services);

    return services[index];
  }

  async deleteService(id) {
    const services = await this.#readFile();
    const index = services.findIndex((s) => s.id === id);

    if (index === -1) return null;

    const [deletedService] = services.splice(index, 1);
    await this.#writeFile(services);

    return deletedService;
  }
}