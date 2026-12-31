function PendingDisposalSection({ items }) {
  return (
    <section className="panel pending-disposal-panel">
      <div className="panel-heading">
        <div>
          <h2>Pending disposal</h2>
          <p>{items.length} {items.length === 1 ? "device" : "devices"} awaiting disposal</p>
        </div>
      </div>
      <div className="table-scroll" role="region" aria-label="Devices pending disposal" tabIndex="0">
        <table>
          <thead>
            <tr>
              <th>DEVICE NAME</th>
              <th>CATEGORY</th>
              <th>QUANTITY</th>
              <th>LOCATION</th>
              <th>CONDITION</th>
              <th>DISPOSAL STATUS</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.name}</strong></td>
                <td>{item.category}</td>
                <td><b className="quantity">{item.quantity}</b> units</td>
                <td>{item.location}</td>
                <td>{item.condition}</td>
                <td><span className="status-pill status-inspection">Pending</span></td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="no-results" colSpan="6">
                  No devices are currently pending disposal.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PendingDisposalSection;
