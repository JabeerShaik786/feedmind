import { useEffect, useMemo, useState } from 'react'

const defaultForm = {
  student_name: '',
  roll_number: '',
  department: 'CSE',
  year: 1,
  section: 'A',
  faculty: '',
  category: 'Faculty',
  rating: 5,
  feedback_message: '',
}

const departments = ['CSE', 'ECE', 'EEE', 'IT', 'DS', 'MECH', 'CIVIL', 'MBA', 'MCA', 'AIML']

const categories = [
  'Faculty',
  'Labs',
  'Hostel',
  'WiFi',
  'Placements',
  'Canteen',
  'Transport',
  'Library',
  'Campus',
]

// Example faculty mapping (extend as needed)
const facultyData = {
  CSE: {
    '1st Year': {
      A: [
        { name: 'Ravi', subject: 'Maths' },
        { name: 'Suma', subject: 'Physics' },
      ],
      B: [{ name: 'Kiran', subject: 'English' }],
    },
    '2nd Year': {
      A: [{ name: 'Neha', subject: 'Operating Systems' }],
      B: [{ name: 'Arjun', subject: 'Data Structures' }],
    },
  },
  ECE: {
    '1st Year': {
      A: [{ name: 'Vikram', subject: 'Circuit Analysis' }],
      B: [{ name: 'Priya', subject: 'Signals' }],
    },
  },
}

function yearLabel(year) {
  const y = Number(year)
  if (y === 1) return '1st Year'
  if (y === 2) return '2nd Year'
  if (y === 3) return '3rd Year'
  return '4th Year'
}

export default function FeedbackForm({ onSubmit }) {
  const [form, setForm] = useState(defaultForm)
  const [status, setStatus] = useState('idle')

  const facultyOptions = useMemo(() => {
    const dep = facultyData[form.department]
    const y = dep?.[yearLabel(form.year)]
    const list = y?.[form.section]

    const items = list ?? []
    return items.map((f) => ({
      value: `${f.name}||${f.subject}`,
      label: `${f.name} - ${f.subject}`,
      ...f,
    }))
  }, [form.department, form.year, form.section])

  useEffect(() => {
    // If current selection becomes invalid after dropdown changes, reset
    if (!facultyOptions.some((o) => o.value === form.faculty)) {
      setForm((cur) => ({ ...cur, faculty: facultyOptions[0]?.value ?? '' }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facultyOptions])

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')

    const [facultyName, facultySubject] = form.faculty ? form.faculty.split('||') : ['', '']

    try {
      // Keep API integration compatible: submit existing fields + faculty selection
      await onSubmit({
        ...form,
        faculty_name: facultyName || undefined,
        faculty_subject: facultySubject || undefined,
        year: Number(form.year),
        rating: Number(form.rating),
      })

      setForm(defaultForm)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="panel form-grid glass neon" onSubmit={handleSubmit}>
      <div className="section-head">
        <h2>Submit Student Feedback</h2>
        <p>Capture real college feedback across academic, hostel, transport, and campus services.</p>
      </div>

      <div className="grid-2">
        <label>
          Student Name
          <input
            value={form.student_name}
            onChange={(e) => update('student_name', e.target.value)}
            required
          />
        </label>

        <label>
          Roll Number
          <input
            value={form.roll_number}
            onChange={(e) => update('roll_number', e.target.value)}
            required
          />
        </label>

        <label>
          Department
          <select value={form.department} onChange={(e) => update('department', e.target.value)}>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>

        <label>
          Year
          <select value={form.year} onChange={(e) => update('year', e.target.value)}>
            {[1, 2, 3, 4].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label>
          Section
          <select value={form.section} onChange={(e) => update('section', e.target.value)}>
            {['A', 'B', 'C', 'D'].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label>
          Faculty (Auto)
          <select value={form.faculty} onChange={(e) => update('faculty', e.target.value)}>
            {facultyOptions.length === 0 ? (
              <option value="">No faculty data</option>
            ) : (
              facultyOptions.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))
            )}
          </select>
        </label>

        <label>
          Feedback Category
          <select value={form.category} onChange={(e) => update('category', e.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Rating
          <select value={form.rating} onChange={(e) => update('rating', e.target.value)}>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Feedback Message
        <textarea
          rows="5"
          value={form.feedback_message}
          onChange={(e) => update('feedback_message', e.target.value)}
          placeholder="Faculty teaching is excellent."
          required
        />
      </label>

      <div className="form-footer">
        <button className="primary-btn" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting...' : 'Send Feedback'}
        </button>

        <span className={`form-status ${status}`}>
          {status === 'success' ? 'Submitted successfully' : status === 'error' ? 'Submission failed' : 'Ready'}
        </span>
      </div>
    </form>
  )
}

