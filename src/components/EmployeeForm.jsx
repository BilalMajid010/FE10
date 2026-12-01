
function EmployeeForm({
    formData,
    errors,
    editingId,
    onChange,
    onSkillChange,
    onSubmit,
    onReset
}) {
    const skillsList = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js"
    ];

    return (
        <form className="employee-form" onSubmit={onSubmit}>
            <h2>{editingId ? "Edit Employee" : "Register Employee"}</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label>Employee Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={onChange}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                    />
                    {errors.email && <p className="error">{errors.email}</p>}
                </div>

                <div className="form-group">
                    <label>Mobile</label>
                    <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={onChange}
                    />
                    {errors.mobile && <p className="error">{errors.mobile}</p>}
                </div>

                <div className="form-group">
                    <label>Department</label>
                    <select
                        name="department"
                        value={formData.department}
                        onChange={onChange}
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                    </select>
                    {errors.department && (
                        <p className="error">{errors.department}</p>
                    )}
                </div>

                <div className="form-group">
                    <label>Designation</label>
                    <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={onChange}
                    />
                    {errors.designation && (
                        <p className="error">{errors.designation}</p>
                    )}
                </div>

                <div className="form-group">
                    <label>Joining Date</label>
                    <input
                        type="date"
                        name="joiningDate"
                        value={formData.joiningDate}
                        onChange={onChange}
                    />
                    {errors.joiningDate && (
                        <p className="error">{errors.joiningDate}</p>
                    )}
                </div>
            </div>

            <div className="form-group">
                <label>Gender</label>

                <div className="options">
                    {["Male", "Female", "Other"].map(gender => (
                        <label key={gender}>
                            <input
                                type="radio"
                                name="gender"
                                value={gender}
                                checked={formData.gender === gender}
                                onChange={onChange}
                            />
                            {gender}
                        </label>
                    ))}
                </div>

                {errors.gender && <p className="error">{errors.gender}</p>}
            </div>

            <div className="form-group">
                <label>Skills</label>

                <div className="options">
                    {skillsList.map(skill => (
                        <label key={skill}>
                            <input
                                type="checkbox"
                                checked={formData.skills.includes(skill)}
                                onChange={event =>
                                    onSkillChange(event, skill)
                                }
                            />
                            {skill}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-buttons">
                <button type="submit">
                    {editingId ? "Update Employee" : "Register Employee"}
                </button>

                <button type="button" className="secondary" onClick={onReset}>
                    Reset
                </button>
            </div>
        </form>
    );
}

export default EmployeeForm;
