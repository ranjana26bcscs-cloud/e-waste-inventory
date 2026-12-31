import { categoryColors } from "../utils/inventory.js";
import Icon from "./Icon.jsx";

function CategoryChart({ categories, largestCategory }) {
  return (
    <div className="panel category-panel">
      <div className="panel-heading">
        <div>
          <h2>Items by category</h2>
          <p>Inventory breakdown by device type</p>
        </div>
        <button className="subtle-select">This month <Icon name="down" size={15} /></button>
      </div>
      <div className="category-chart">
        <div className="chart-y-labels">
          <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
        </div>
        <div className="chart-bars">
          {[...categories].reverse().map((category) => (
            <div className="chart-column" key={category.name}>
              <div className="bar-track">
                <span
                  className="bar-fill"
                  style={{
                    height: `${Math.max(3, (category.quantity / largestCategory) * 100)}%`,
                    backgroundColor: categoryColors[category.name],
                  }}
                  title={`${category.quantity} ${category.name.toLowerCase()}`}
                />
              </div>
              <span className="bar-label">
                {category.name === "Small appliances" ? "Small" : category.name.split(" ")[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="category-legend">
        {categories.slice(0, 4).map((category) => (
          <span key={category.name}>
            <i style={{ backgroundColor: categoryColors[category.name] }} />
            {category.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CategoryChart;
