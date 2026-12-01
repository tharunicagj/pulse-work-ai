import React, { useState, useEffect } from 'react'

import {
  getProperties,
  addProperty,
  updateProperty,
  deleteProperty
} from '../services/PropertyApi.jsx';

function Properties() {

  const [properties, setProperties] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    propertyType: "",
    status: "Available"
  });

  const [editId, setEditId] = useState(null);

  // GET - fetch all properties
  const fetchProperties = async () => {
    try {
      const data = await getProperties();
      setProperties(data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // POST - Add property and PUT - Update property
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const propertyData = {
        ...formData,
        title: formData.title.trim(),
        location: formData.location.trim(),
        rent: Number(formData.rent),
        propertyType: formData.propertyType.trim()
      };

      if (editId) {
        await updateProperty(editId, propertyData);
        alert("Property updated successfully");
      } else {
        await addProperty(propertyData);
        alert("Property added successfully");
      }

      setFormData({
        title: "",
        location: "",
        rent: "",
        propertyType: "",
        status: "Available"
      });

      setEditId(null);

      await fetchProperties();

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something Went Wrong");
    }
  };

  // Edit property
  const handleEdit = (property) => {
    setFormData({
      title: property.title,
      location: property.location,
      rent: property.rent,
      propertyType: property.propertyType,
      status: property.status
    });

    setEditId(property._id);
  };

  // DELETE - Delete property
  const handleDelete = async (id) => {
    try {
      await deleteProperty(id);

      alert("Property deleted successfully");

      await fetchProperties();

    } catch (error) {
      console.error(error);
      alert("Error deleting property");
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);

    setFormData({
      title: "",
      location: "",
      rent: "",
      propertyType: "",
      status: "Available"
    });
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>RentEasy - Property Management System</h1>

      <h2>
        {editId ? "Update Property" : "Add Property"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Enter property title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="location"
          placeholder="Enter location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="number"
          name="rent"
          placeholder="Enter rent amount"
          value={formData.rent}
          onChange={handleChange}
          min="1"
          required
        />
        <br /><br />

        <input
          type="text"
          name="propertyType"
          placeholder="Enter property type"
          value={formData.propertyType}
          onChange={handleChange}
          required
        />
        <br /><br />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="Available">Available</option>
          <option value="Rented">Rented</option>
        </select>

        <br /><br />

        <button type="submit">
          {editId ? "Update Property" : "Add Property"}
        </button>

        {editId && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}

      </form>

      <hr />

      <h2>Properties List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Title</th>
            <th>Location</th>
            <th>Rent</th>
            <th>Property Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {properties.map((property) => (

            <tr key={property._id}>

              <td>{property.title}</td>

              <td>{property.location}</td>

              <td>₹{property.rent}</td>

              <td>{property.propertyType}</td>

              <td>{property.status}</td>

              <td>
                <button onClick={() => handleEdit(property)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(property._id)}>
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {properties.length === 0 && (
        <p>No properties found.</p>
      )}

    </div>
  );
}

export default Properties;