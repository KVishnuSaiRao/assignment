"use client";

import { useMemo, useState } from "react";
import { employees as initialEmployees, Employee } from "../data/employees";
import EmployeeForm from "./EmployeeForm";

export default function EmployeeTable() {
  const [data, setData] = useState<Employee[]>(initialEmployees);

  // modal / edit state
  const [open, setOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  // search state
  const [searchName, setSearchName] = useState("");
  const [searchMobile, setSearchMobile] = useState("");

  // pagination
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // derived: filtered data based on search
  const filteredData = useMemo(() => {
    return data.filter((emp) => {
      const fullname = `${emp.firstName} ${emp.lastName}`.toLowerCase();
      const nameMatch = fullname.includes(searchName.trim().toLowerCase());
      const mobileMatch = emp.mobile.includes(searchMobile.trim());
      return nameMatch && mobileMatch;
    });
  }, [data, searchName, searchMobile]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentData = filteredData.slice((page - 1) * pageSize, page * pageSize);

  // open Add modal
  const onAdd = () => {
    setSelectedEmployee({
      id: Date.now().toString(),
      firstName: "",
      lastName: "",
      mobile: "",
      email: "",
      gender: "Male",
      birthDate: "",
      country: "",
      city: "",
      address: "",
      skills: [],
    });
    setIsEditMode(false);
    setOpen(true);
  };

  // open Edit modal
  const onEdit = (emp: Employee) => {
    // clone to avoid accidental mutation while editing
    setSelectedEmployee({ ...emp });
    setIsEditMode(true);
    setOpen(true);
  };

  // delete
  const onDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;
    setData((prev) => prev.filter((e) => e.id !== id));
    // ensure page is valid after deletion
    setPage((p) => {
      const newTotal = Math.max(1, Math.ceil((filteredData.length - 1) / pageSize));
      return Math.min(p, newTotal);
    });
  };

  // save new employee (now accepts emp from EmployeeForm)
  const onSave = (emp: Employee) => {
    const withId = emp.id ? emp : { ...emp, id: Date.now().toString() };
    setData((prev) => [...prev, withId]);
    setOpen(false);
    setPage(Math.ceil((filteredData.length + 1) / pageSize)); // jump to last page roughly
  };

  // update existing employee (accepts emp from EmployeeForm)
  const onUpdate = (emp: Employee) => {
    setData((prev) =>
      prev.map((item) => (item.id === emp.id ? emp : item))
    );
    setOpen(false);
  };

  // search handlers — keep page in sync (reset to 1)
  const onSearchNameChange = (v: string) => {
    setSearchName(v);
    setPage(1);
  };
  const onSearchMobileChange = (v: string) => {
    setSearchMobile(v);
    setPage(1);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employee List</h1>

      {/* Search section */}
      <div className="mb-4 flex gap-3 items-end">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input
            value={searchName}
            onChange={(e) => onSearchNameChange(e.target.value)}
            placeholder="Search by name"
            className="border px-3 py-2 rounded w-64"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Mobile</label>
          <input
            value={searchMobile}
            onChange={(e) => onSearchMobileChange(e.target.value)}
            placeholder="Search by mobile"
            className="border px-3 py-2 rounded w-64"
          />
        </div>

        <button
          onClick={() => {
            setSearchName("");
            setSearchMobile("");
            setPage(1);
          }}
          className="bg-gray-200 px-4 py-2 rounded"
        >
          Clear
        </button>

        <div className="ml-auto">
          <button
            onClick={onAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Employee
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-auto border rounded">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">First Name</th>
              <th className="p-2 text-left">Last Name</th>
              <th className="p-2 text-left">Mobile</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">City</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  No records found
                </td>
              </tr>
            ) : (
              currentData.map((emp) => (
                <tr key={emp.id} className="border-t">
                  <td className="p-2">{emp.firstName}</td>
                  <td className="p-2">{emp.lastName}</td>
                  <td className="p-2">{emp.mobile}</td>
                  <td className="p-2">{emp.email}</td>
                  <td className="p-2">{emp.city}</td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => onEdit(emp)}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(emp.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

       {/* Pagination  */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredData.length === 0 ? 0 : (page - 1) * pageSize + 1} -
          {Math.min(page * pageSize, filteredData.length)} of {filteredData.length}
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <div>
            Page {page} / {totalPages}
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal (Add / Edit) replaced with EmployeeForm */}
      {open && selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-[720px] max-w-full p-6 rounded shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              {isEditMode ? "Edit Employee" : "Add Employee"}
            </h2>

            <EmployeeForm
              mode={isEditMode ? "edit" : "add"}
              data={selectedEmployee || undefined}
              onCancel={() => setOpen(false)}
              onSubmit={(emp) => {
                if (isEditMode) {
                  onUpdate(emp);
                } else {
                  onSave({ ...emp, id: emp.id || Date.now().toString() });
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}