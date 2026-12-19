
import { useState } from 'react';
import axios from 'axios';
import './RequestForm.css';

export default function RequestForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'phone'
        ? value.replace(/\D/g, '').slice(0, 10)
        : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/request`,
        formData
      );

      alert(response.data.message || 'Request submitted successfully!');

      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
      });

    } catch (error) {
      console.error(
        'Error submitting request:',
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        'Failed to submit request. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="request" className="request-form-section">
      <h2>Request a Service</h2>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            required
          />

          <textarea
            name="service"
            placeholder="Describe your requirement"
            value={formData.service}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </section>
  );
}
