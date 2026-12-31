import { categories } from "../utils/inventory.js";
import Icon from "./Icon.jsx";

function AddItemModal({ onAdd, onClose }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onAdd({
      id: Date.now(),
      name: formData.get("name").trim(),
      category: formData.get("category"),
      quantity: Number(formData.get("quantity")),
      location: formData.get("location").trim(),
      status: formData.get("status"),
      date: "Just now",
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
              <h2 id="modal-title">Add e-waste</h2>
              <p>Add collected devices to your inventory.</p>
            </div>
          </div>
          <button className="icon-button" aria-label="Close form" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Item name
            <input name="name" placeholder="e.g. Dell Latitude 5420" required maxLength="70" />
          </label>
          <div className="form-row">
            <label>
              Category
              <select name="category" defaultValue="Laptops">
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              Quantity
              <input name="quantity" type="number" min="1" max="100000" defaultValue="1" required />
            </label>
          </div>
          <label>
            Storage location
            <input name="location" placeholder="e.g. Warehouse A" required maxLength="50" />
          </label>
          <label>
            Status
            <select name="status" defaultValue="Needs inspection">
              <option>Needs inspection</option>
              <option>Ready to recycle</option>
              <option>In storage</option>
            </select>
          </label>
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-button">
              <Icon name="plus" size={17} /> Add to inventory
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddItemModal;
