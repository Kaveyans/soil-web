const tasks = [
  { name: 'Site Survey - Block A', user: 'Anika', deadline: '2025-11-20', status: 'In Progress', notes: 'Drone imagery pending' },
  { name: 'Soil Sampling', user: 'Rahul', deadline: '2025-11-18', status: 'Completed', notes: 'Samples logged' },
  { name: 'Irrigation Line Repair', user: 'Meera', deadline: '2025-11-22', status: 'At Risk', notes: 'Parts delayed' },
]

function Status({ s }) {
  const cls = s === 'Completed' ? 'status-pill status-green' : s === 'At Risk' ? 'status-pill status-red' : 'status-pill status-yellow'
  return <span className={cls}>{s}</span>
}

export default function OperationsTasks() {
  return (
    <div>
      <h2 className="section-title">Tasks Manager</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Task Name</th><th>Assigned User</th><th>Deadline</th><th>Status</th><th>Site Update Notes</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, i) => (
              <tr key={i}>
                <td>{t.name}</td>
                <td>{t.user}</td>
                <td>{t.deadline}</td>
                <td><Status s={t.status} /></td>
                <td>{t.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}