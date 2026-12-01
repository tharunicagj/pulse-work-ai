import Property from "../model/Property.js";

// GET all properties
export const getProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add property
export const addProperty = async (req, res) => {
  try {
    const { title, location, rent, propertyType, status } = req.body;

    const property = await Property.create({
      title: title.trim(),
      location: location.trim(),
      rent,
      propertyType: propertyType.trim(),
      status
    });

    res.status(201).json(property);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET one property
export const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    res.status(200).json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update property
export const updateProperty = async (req, res) => {
  try {
    const { title, location, rent, propertyType, status } = req.body;

    const updatedData = {};

    if (title !== undefined) updatedData.title = title.trim();
    if (location !== undefined) updatedData.location = location.trim();
    if (rent !== undefined) updatedData.rent = rent;
    if (propertyType !== undefined) updatedData.propertyType = propertyType.trim();
    if (status !== undefined) updatedData.status = status;

    const property = await Property.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true, runValidators: true }
    );

    if (!property) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    res.status(200).json(property);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE property
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};