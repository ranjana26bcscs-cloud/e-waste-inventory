import { useState } from "react";
import { categories, conditions, disposalStatuses } from "../utils/inventory.js";
import Icon from "./Icon.jsx";

function validateDevice(values) {
  const errors = {};

  if (!values.name) errors.name = "Enter a device name.";
  if (!categories.includes(values.category)) errors.category = "Choose a category.";
  if (!values.quantityText) {
    errors.quantity = "Enter a quantity.";
  } else if (
    !Number.isInteger(Number(values.quantityText)) ||
    Number(values.quantityText) < 1 ||
    Number(values.quantityText) > 100000
  ) {
    errors.quantity = "Enter a whole number from 1 to 100,000.";
  }
  if (!values.location) errors.location = "Enter a storage location.";
  if (!conditions.includes(values.condition) || values.condition === "Not recorded") {
    errors.condition = "Choose a device condition.";
  }
  if (!values.purchaseDate) errors.purchaseDate = "Choose the device's purchase date.";
  if (!disposalStatuses.includes(values.disposalStatus)) {
    errors.disposalStatus = "Choose a disposal status.";
  }

  return errors;
}

function FieldError({ field, errors }) {
  if (!errors[field]) return null;
  return <small className="field-error" id={`${field}-error`}>{errors[field]}</small>;
}

function AddItemModal({
  defaultCondition,
  defaultDisposalStatus,
  item,
  onSave,
  onClose,
}) {
  const [errors, setErrors] = useState({});

  function clearFieldError(event) {
    const { name } = event.target;
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get("name") || "").trim(),
      category: String(formData.get("category") || ""),
      quantityText: String(formData.get("quantity") || "").trim(),
      location: String(formData.get("location") || "").trim(),
      condition: String(formData.get("condition") || ""),
      purchaseDate: String(formData.get("purchaseDate") || ""),
      disposalStatus: String(formData.get("disposalStatus") || ""),
    };
    const validationErrors = validateDevice(values);
    setErrors(validationErrors);

    const firstInvalidField = Object.keys(validationErrors)[0];
    if (firstInvalidField) {
      const field = event.currentTarget.elements.namedItem(firstInvalidField);
      if (field) field.focus();
      return;
    }

    onSave({
      id: item ? item.id : Date.now(),
      name: values.name,
      category: values.category,
      quantity: Number(values.quantityText),
      location: values.location,
      condition: values.condition,
      purchaseDate: values.purchaseDate,
      disposalStatus: values.disposalStatus,
    });
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="item-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <span className="modal-icon"><Icon name="box" /></span>
            <div>
              <h2 id="modal-title">{item ? "Edit device" : "Add e-waste"}</h2>
              <p>
                {item
                  ? "Update the device details below."
                  : "Add collected devices to your inventory."}
              </p>
            </div>
          </div>
          <button className="icon-button" aria-label="Close form" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <form noValidate onSubmit={handleSubmit} onChange={clearFieldError}>
          {Object.values(errors).some(Boolean) && (
            <div className="form-error-summary" role="alert">
              Please correct the highlighted fields before saving this device.
            </div>
          )}
          <label>
            Device name
            <input
              name="name"
              placeholder="e.g. Dell Latitude 5420"
              defaultValue={item ? item.name : ""}
              required
              maxLength="70"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <FieldError field="name" errors={errors} />
          </label>
          <div className="form-row">
            <label>
              Category
              <select
                name="category"
                defaultValue={item ? item.category : ""}
                required
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? "category-error" : undefined}
              >
                <option value="">Select a category</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
              <FieldError field="category" errors={errors} />
            </label>
            <label>
              Quantity
              <input
                name="quantity"
                type="number"
                min="1"
                max="100000"
                defaultValue={item ? item.quantity : "1"}
                required
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={errors.quantity ? "quantity-error" : undefined}
              />
              <FieldError field="quantity" errors={errors} />
            </label>
          </div>
          <label>
            Storage location
            <input
              name="location"
              placeholder="e.g. Warehouse A"
              defaultValue={item ? item.location : ""}
              required
              maxLength="50"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "location-error" : undefined}
            />
            <FieldError field="location" errors={errors} />
          </label>
          <label>
            Condition
            <select
              name="condition"
              defaultValue={item ? item.condition : defaultCondition}
              required
              aria-invalid={Boolean(errors.condition)}
              aria-describedby={errors.condition ? "condition-error" : undefined}
            >
              <option value="">Select a condition</option>
              {conditions.filter((condition) => condition !== "Not recorded").map((condition) => (
                <option key={condition}>{condition}</option>
              ))}
            </select>
            <FieldError field="condition" errors={errors} />
          </label>
          <label>
            Purchase date
            <input
              name="purchaseDate"
              type="date"
              defaultValue={item ? item.purchaseDate : ""}
              required
              aria-invalid={Boolean(errors.purchaseDate)}
              aria-describedby={errors.purchaseDate ? "purchaseDate-error" : undefined}
            />
            <FieldError field="purchaseDate" errors={errors} />
          </label>
          <label>
            Disposal status
            <select
              name="disposalStatus"
              defaultValue={item ? item.disposalStatus : defaultDisposalStatus}
              required
              aria-invalid={Boolean(errors.disposalStatus)}
              aria-describedby={errors.disposalStatus ? "disposalStatus-error" : undefined}
            >
              <option value="">Select a disposal status</option>
              {disposalStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            <FieldError field="disposalStatus" errors={errors} />
          </label>
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-button">
              {item ? <Icon name="edit" size={16} /> : <Icon name="plus" size={17} />}
              {item ? "Save changes" : "Add to inventory"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddItemModal;
