const VALID_STATUSES = ['pending', 'completed', 'cancelled'];

class AdoptionController {
  constructor(repository) {
    this.repository = repository;
  }

  getAll = (req, res) => {
    const adoptions = this.repository.getAll();
    res.json(adoptions);
  };

  getById = (req, res) => {
    const { id } = req.params;
    const adoption = this.repository.getById(id);
    if (!adoption) {
      return res.status(404).json({ error: 'Adoption not found' });
    }
    res.json(adoption);
  };

  create = (req, res) => {
    const { petName, ownerName, date, status } = req.body;

    if (!petName || typeof petName !== 'string' || petName.trim() === '') {
      return res.status(400).json({ error: 'petName is required and must be a non-empty string' });
    }
    if (!ownerName || typeof ownerName !== 'string' || ownerName.trim() === '') {
      return res.status(400).json({ error: 'ownerName is required and must be a non-empty string' });
    }
    if (date && isNaN(Date.parse(date))) {
      return res.status(400).json({ error: 'date must be a valid date string' });
    }
    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const adoption = this.repository.create({
      petName: petName.trim(),
      ownerName: ownerName.trim(),
      date: date || new Date().toISOString(),
      status: status || 'pending',
    });

    res.status(201).json(adoption);
  };

  update = (req, res) => {
    const { id } = req.params;
    const { petName, ownerName, date, status } = req.body;

    const existing = this.repository.getById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Adoption not found' });
    }

    if (petName !== undefined && (typeof petName !== 'string' || petName.trim() === '')) {
      return res.status(400).json({ error: 'petName must be a non-empty string' });
    }
    if (ownerName !== undefined && (typeof ownerName !== 'string' || ownerName.trim() === '')) {
      return res.status(400).json({ error: 'ownerName must be a non-empty string' });
    }
    if (date !== undefined && isNaN(Date.parse(date))) {
      return res.status(400).json({ error: 'date must be a valid date string' });
    }
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const updatedData = {};
    if (petName !== undefined) updatedData.petName = petName.trim();
    if (ownerName !== undefined) updatedData.ownerName = ownerName.trim();
    if (date !== undefined) updatedData.date = date;
    if (status !== undefined) updatedData.status = status;

    const updated = this.repository.update(id, updatedData);
    res.json(updated);
  };

  delete = (req, res) => {
    const { id } = req.params;
    const deleted = this.repository.delete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Adoption not found' });
    }
    res.json({ message: 'Adoption deleted successfully', id });
  };
}

module.exports = AdoptionController;