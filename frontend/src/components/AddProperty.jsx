import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import propertySchema from '../lib/PropertySchema'
import { generatePropertySummary } from '../services/PropertyApi'

const AddProperty = () => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(propertySchema)
  })

  // AI Summarizer states
  const [description, setDescription] = useState("")
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
  const [aiError, setAiError] = useState("")

  // Generate AI Property Summary
  const handleGenerateSummary = async () => {

    if (!description.trim()) {
      setAiError("Please enter a property description")
      return
    }

    try {
      setLoading(true)
      setAiError("")
      setSummary("")

      const response = await generatePropertySummary(description)

      if (response.success) {
        setSummary(response.summary)
      } else {
        setAiError(response.message || "Unable to generate summary")
      }

    } catch (error) {
      console.error("AI Summary Error:", error)

      setAiError(
        error.response?.data?.message ||
        "Unable to generate AI summary. Please try again."
      )

    } finally {
      setLoading(false)
    }
  }

  const submit = (data) => {
    console.log(data)

    alert("Property added successfully!")

    reset()
  }

  return (
    <div className="p-6 w-full">

      <h1 className="text-2xl font-bold mb-5">
        Add New Property
      </h1>

      <form
        onSubmit={handleSubmit(submit)}
        className="flex flex-col gap-4"
      >

        {/* Property Name */}
        <div>
          <label className="font-semibold">
            Property Name
          </label>

          <input
            type="text"
            {...register("Name")}
            placeholder="Enter property name"
            className="border p-2 w-full rounded"
          />

          <p className="text-red-500">
            {errors.Name?.message}
          </p>
        </div>

        {/* Location */}
        <div>
          <label className="font-semibold">
            Location
          </label>

          <input
            type="text"
            {...register("location")}
            placeholder="Enter location"
            className="border p-2 w-full rounded"
          />

          <p className="text-red-500">
            {errors.location?.message}
          </p>
        </div>

        {/* Monthly Rent */}
        <div>
          <label className="font-semibold">
            Monthly Rent
          </label>

          <input
            type="number"
            {...register("price")}
            placeholder="Enter monthly rent"
            className="border p-2 w-full rounded"
          />

          <p className="text-red-500">
            {errors.price?.message}
          </p>
        </div>

        {/* Property Type */}
        <div>
          <label className="font-semibold">
            Property Type
          </label>

          <select
            {...register("propertyType")}
            className="border p-2 w-full rounded"
          >
            <option value="">Select property type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Commercial">Commercial</option>
          </select>

          <p className="text-red-500">
            {errors.propertyType?.message}
          </p>
        </div>

        {/* AI Property Summarizer */}
        <div className="border rounded-lg p-4 bg-gray-50">

          <h2 className="text-xl font-bold mb-3">
            AI Property Auto-Summarizer
          </h2>

          <label className="font-semibold">
            Property Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter property details. Example: A spacious 2BHK apartment in Coimbatore with parking, balcony and nearby shops."
            className="border p-3 w-full rounded mt-2"
            rows="4"
          />

          <button
            type="button"
            onClick={handleGenerateSummary}
            disabled={loading}
            className="bg-purple-600 text-white p-2 px-4 rounded mt-3 hover:bg-purple-700 disabled:bg-gray-400"
          >
            {loading ? "Generating..." : "Generate AI Summary"}
          </button>

          {aiError && (
            <p className="text-red-500 mt-3">
              {aiError}
            </p>
          )}

          {summary && (
            <div className="mt-4 p-4 bg-white border border-green-400 rounded">

              <h3 className="font-bold text-green-700 mb-2">
                AI Generated Summary
              </h3>

              <p>{summary}</p>

            </div>
          )}

        </div>

        {/* Add Property Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Add Property
        </button>

      </form>

    </div>
  )
}

export default AddProperty