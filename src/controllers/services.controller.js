import ServiceManager from '../managers/ServiceManager.js';

const serviceManager = new ServiceManager();

export const getServices = async (req, res) => {
  const { category, available } = req.query;
  let services = await serviceManager.getServices();

  if (category) {
    services = services.filter((service) => service.category === category);
  }

  if (available !== undefined) {
    const isAvailable = available === 'true';
    services = services.filter((service) => service.available === isAvailable);
  }

  res.status(200).json(services);
};

export const getServiceById = async (req, res) => {
  const service = await serviceManager.getServiceById(req.params.sid);

  if (!service) {
    return res.status(404).json({ error: 'Servicio no encontrado' });
  }

  res.status(200).json(service);
};

export const createService = async (req, res) => {
  try {
    const newService = await serviceManager.addService(req.body);
    res.status(201).json(newService);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateService = async (req, res) => {
  const updatedService = await serviceManager.updateService(req.params.sid, req.body);

  if (!updatedService) {
    return res.status(404).json({ error: 'Servicio no encontrado' });
  }

  res.status(200).json(updatedService);
};

export const deleteService = async (req, res) => {
  const deletedService = await serviceManager.deleteService(req.params.sid);

  if (!deletedService) {
    return res.status(404).json({ error: 'Servicio no encontrado' });
  }

  res.status(200).json(deletedService);
};