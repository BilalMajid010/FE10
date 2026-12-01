
import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import "./App.css";

const initialFormData = {
    name: "",
    email: "",
    mobile: "",
    department: "",
    designation: "",
    joiningDate: "",
    gender: "",
    skills: []
};

function App() {
    const [formData, setFormData] = useState(initialFormData);
    const [employees, setEmployees] = useState([]);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [editingId, setEditingId] = useState(null);

    // Handle text, select, date, and radio inputs
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));

        setErrors(previousErrors => ({
            ...previousErrors,
            [name]: ""
        }));

        setSuccess("");
    }

    // Handle skills checkboxes
    function handleSkillChange(event, skill) {
        const { checked } = event.target;

        setFormData(previousData => ({
            ...previousData,
            skills: checked
                ? [...previousData.skills, skill]
                : previousData.skills.filter(
                    previousSkill => previousSkill !== skill
                )
        }));

        setSuccess("");
    }

    // Validate form data
    function validateForm() {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email address";
        }

        const mobileDigits = formData.mobile.replace(/\D/g, "");

        if (!formData.mobile.trim()) {
            newErrors.mobile = "Mobile number is required";
        } else if (mobileDigits.length < 10 || mobileDigits.length > 15) {
            newErrors.mobile = "Enter a valid mobile number";
        }

        if (!formData.department) {
            newErrors.department = "Select a department";
        }

        if (!formData.designation.trim()) {
            newErrors.designation = "Designation is required";
        }

        if (!formData.joiningDate) {
            newErrors.joiningDate = "Joining date is required";
        }

        if (!formData.gender) {
            newErrors.gender = "Select a gender";
        }

        return newErrors;
    }

    // Submit form
    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSuccess("");
            return;
        }

        if (editingId !== null) {
            setEmployees(previousEmployees =>
                previousEmployees.map(employee =>
                    employee.id === editingId
                        ? { ...formData, id: editingId }
                        : employee
                )
            );

            setSuccess("Employee updated successfully");
        } else {
            const newEmployee = {
                ...formData,
                skills: [...formData.skills],
                id: Date.now()
            };

            setEmployees(previousEmployees => [
                ...previousEmployees,
                newEmployee
            ]);

            setSuccess("Employee registered successfully");
        }

        resetForm();
    }

    // Reset form
    function resetForm() {
        setFormData(initialFormData);
        setErrors({});
        setEditingId(null);
    }

    // Edit employee
    function handleEdit(employee) {
        setFormData({
            ...employee,
            skills: [...employee.skills]
        });

        setEditingId(employee.id);
        setErrors({});
        setSuccess("");
    }

    // Delete employee
    function handleDelete(id) {
        setEmployees(previousEmployees =>
            previousEmployees.filter(employee => employee.id !== id)
        );

        if (editingId === id) {
            resetForm();
        }

        setSuccess("Employee deleted successfully");
    }

    return (
        <div className="app">
            <header className="header">
                <h1>Employee Registration</h1>
                <p>Register and manage employee records</p>
            </header>

            {success && <div className="success">{success}</div>}

            <EmployeeForm
                formData={formData}
                errors={errors}
                editingId={editingId}
                onChange={handleChange}
                onSkillChange={handleSkillChange}
                onSubmit={handleSubmit}
                onReset={resetForm}
            />

            <EmployeeTable
                employees={employees}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default App;
