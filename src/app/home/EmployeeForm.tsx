"use client";

import { useState } from "react";
import { Employee } from "../data/employees";

interface Props {
  mode: "add" | "edit";
  data?: Employee;
  onCancel: () => void;
  onSubmit: (emp: Employee) => void;
}

export default function EmployeeForm({ mode, data, onCancel, onSubmit }: Props) {
  const [form, setForm] = useState<Employee>(
    data || {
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
    } as any
  );

  const skillsList = [
    "AWS",
    "DevOps",
    "Full Stack Developer",
    "Middleware",
    "QA-Automation",
    "WebServices",
  ];

  const toggleSkill = (skill: string) => {
    setForm((prev) => {
      const exists = prev.skills?.includes(skill);
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((s) => s !== skill)
          : [...(prev.skills || []), skill],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* TOP FIELDS */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label>First Name</label>
          <input
            className="border p-2 w-full"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
        </div>

        <div>
          <label>Last Name</label>
          <input
            className="border p-2 w-full"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            className="border p-2 w-full"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label>Mobile Number</label>
          <input
            className="border p-2 w-full"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
          />
        </div>

        <div>
          <label>Date Of Birth</label>
          <input
            type="date"
            className="border p-2 w-full"
            value={form.birthDate}
            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
          />
        </div>

        <div>
          <label>Gender</label>
          <div className="flex gap-4 mt-2">
            <label>
              <input
                type="radio"
                checked={form.gender === "Male"}
                onChange={() => setForm({ ...form, gender: "Male" })}
              />{" "}
              Male
            </label>

            <label>
              <input
                type="radio"
                checked={form.gender === "Female"}
                onChange={() => setForm({ ...form, gender: "Female" })}
              />{" "}
              Female
            </label>
          </div>
        </div>
      </div>

      {/* ADDRESS */}
      <div className="mt-4">
        <label>Address</label>
        <textarea
          className="border p-2 w-full"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
      </div>

      {/* COUNTRY CITY */}
      <div className="flex gap-4 mt-4">
        <div>
          <label>Country</label>
          <select
            className="border p-2 w-60"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          >
            <option value="">--Select Country--</option>
            <option>India</option>
            <option>USA</option>
          </select>
        </div>

        <div>
          <label>City</label>
          <select
            className="border p-2 w-60"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          >
            <option value="">--Select City--</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Ahmedabad</option>
            <option>Patna</option>
          </select>
        </div>
      </div>

      {/* SKILLS */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Skills</h2>
        <div className="grid grid-cols-3 gap-4 mt-3">
          {skillsList.map((s) => (
            <label key={s} className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={form.skills?.includes(s)}
                onChange={() => toggleSkill(s)}
              />
              {s}
            </label>
          ))}
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          type="submit"
          className={`px-6 py-2 rounded text-white ${
            mode === "add" ? "bg-green-500" : "bg-blue-500"
          }`}
        >
          {mode === "add" ? "Save" : "Update"}
        </button>

        <button
          onClick={onCancel}
          type="button"
          className="bg-red-500 text-white px-6 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
