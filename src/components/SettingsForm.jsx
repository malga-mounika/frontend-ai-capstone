import { useState } from 'react';
import { validateSettingsForm } from '../utils/validation';
import './SettingsForm.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  theme: 'light',
};

const THEMES = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

function SettingsForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState(() => {
    const combined = { ...INITIAL_FORM, ...initialValues };
    const theme = ['light', 'dark'].includes(combined.theme) ? combined.theme : 'light';
    return {
      fullName: combined.fullName ?? '',
      email: combined.email ?? '',
      theme,
    };
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const updateField = (field) => (event) => {
    const { value } = event.target;

    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSuccessMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateSettingsForm(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessMessage('');
      return;
    }

    if (onSubmit) {
      onSubmit({
        ...form,
        fullName: (form.fullName || '').trim(),
        email: (form.email || '').trim(),
      });
    }

    setErrors({});
    setSuccessMessage('Settings saved successfully.');
  };

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <h1 className="settings-form__title">Settings</h1>
        <p className="settings-form__subtitle">
          Manage your profile and app preferences.
        </p>
      </header>

      {successMessage && (
        <div
          className="settings-form__status settings-form__status--success"
          role="status"
        >
          {successMessage}
        </div>
      )}

      <section className="settings-form__section">
        <div className="settings-form__field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={updateField('fullName')}
            placeholder="Jane Doe"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            required
          />
          {errors.fullName && (
            <span id="fullName-error" className="settings-form__error">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={updateField('email')}
            placeholder="jane@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            required
          />
          {errors.email && (
            <span id="email-error" className="settings-form__error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={form.theme}
            onChange={updateField('theme')}
          >
            {THEMES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <div className="settings-form__actions">
        <button type="submit" className="settings-form__btn settings-form__btn--primary">
          Save settings
        </button>
      </div>
    </form>
  );
}

export default SettingsForm;
