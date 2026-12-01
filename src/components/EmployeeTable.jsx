
function EmployeeTable({ employees, onEdit, onDelete }) {
    if (employees.length === 0) {
        return (
            <div className="empty-state">
                <h3>No employees registered yet</h3>
            </div>
        );
    }

    return (
        <div className="table-container">
            <h2>Employee Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Joining Date</th>
                        <th>Gender</th>
                        <th>Skills</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.mobile}</td>
                            <td>{employee.department}</td>
                            <td>{employee.designation}</td>
                            <td>{employee.joiningDate}</td>
                            <td>{employee.gender}</td>
                            <td>{employee.skills.join(", ")}</td>
                            <td>
                                <div className="table-actions">
                                    <button onClick={() => onEdit(employee)}>
                                        Edit
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() => onDelete(employee.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeTable;
