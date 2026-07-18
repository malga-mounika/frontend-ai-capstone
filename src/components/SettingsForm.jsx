import { useState } from 'react';
import './SettingsForm.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  theme: 'system',
  language: 'en',
  emailNotifications: true,
  pushNotifications: false,
  marketingEmails: false,
};

const THEMES = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
];

function SettingsForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({ ...INITIAL_FORM, ...initialValues });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const updateField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox'
        ? event.target.checked
        : event.target.value;

    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setStatus(null);
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      setStatus({ type: 'error', message: 'Please fix the errors below.' });
      return;
    }

    if (onSubmit) {
      onSubmit(form);
    }

    setStatus({ type: 'success', message: 'Settings saved successfully.' });
  };

  const handleReset = () => {
    setForm({ ...INITIAL_FORM, ...initialValues });
    setErrors({});
    setStatus(null);
  };

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <h1 className="settings-form__title">Settings</h1>
        <p className="settings-form__subtitle">
          Manage your profile and app preferences.
        </p>
      </header>

      {status && (
        <div
          className={`settings-form__status settings-form__status--${status.type}`}
          role="status"
        >
          {status.message}
        </div>
      )}

      <section className="settings-form__section">
        <h2 className="settings-form__section-title">Profile</h2>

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
          />
          {errors.email && (
            <span id="email-error" className="settings-form__error">
              {errors.email}
            </span>
          )}
        </div>
      </section>

      <section className="settings-form__section">
        <h2 className="settings-form__section-title">Preferences</h2>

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

        <div className="settings-form__field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={form.language}
            onChange={updateField('language')}
          >
            {LANGUAGES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="settings-form__section">
        <h2 className="settings-form__section-title">Notifications</h2>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="emailNotifications"
            checked={form.emailNotifications}
            onChange={updateField('emailNotifications')}
          />
          <span>Email notifications</span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="pushNotifications"
            checked={form.pushNotifications}
            onChange={updateField('pushNotifications')}
          />
          <span>Push notifications</span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="marketingEmails"
            checked={form.marketingEmails}
            onChange={updateField('marketingEmails')}
          />
          <span>Marketing emails</span>
        </label>
      </section>

      <div className="settings-form__actions">
        <button type="button" className="settings-form__btn settings-form__btn--secondary" onClick={handleReset}>
          Reset
        </button>
        <button type="submit" className="settings-form__btn settings-form__btn--primary">
          Save settings
        </button>
      </div>
    </form>
  );
}

export default SettingsForm;
