import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SettingsForm from './SettingsForm';
import { validateSettingsForm } from '../utils/validation';

describe('SettingsForm component', () => {
  it('renders with default empty values', () => {
    render(<SettingsForm />);
    
    expect(screen.getByLabelText(/full name/i)).toHaveValue('');
    expect(screen.getByLabelText(/email/i)).toHaveValue('');
    expect(screen.getByLabelText(/theme/i)).toHaveValue('light');
  });

  it('renders with initial values passed as props', () => {
    const initialValues = {
      fullName: 'Alice Smith',
      email: 'alice@example.com',
      theme: 'dark',
    };
    render(<SettingsForm initialValues={initialValues} />);

    expect(screen.getByLabelText(/full name/i)).toHaveValue('Alice Smith');
    expect(screen.getByLabelText(/email/i)).toHaveValue('alice@example.com');
    expect(screen.getByLabelText(/theme/i)).toHaveValue('dark');
  });

  it('updates inputs as controlled fields', () => {
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const themeSelect = screen.getByLabelText(/theme/i);

    fireEvent.change(nameInput, { target: { value: 'Bob' } });
    fireEvent.change(emailInput, { target: { value: 'bob@gmail.com' } });
    fireEvent.change(themeSelect, { target: { value: 'dark' } });

    expect(nameInput).toHaveValue('Bob');
    expect(emailInput).toHaveValue('bob@gmail.com');
    expect(themeSelect).toHaveValue('dark');
  });

  it('displays inline validation errors when submitting invalid values', () => {
    const handleSubmit = vi.fn();
    render(<SettingsForm onSubmit={handleSubmit} />);

    const submitBtn = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitBtn);

    // Both are required/empty
    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);

    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('displays validation error for invalid email format', () => {
    const handleSubmit = vi.fn();
    render(<SettingsForm onSubmit={handleSubmit} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);

    fireEvent.change(nameInput, { target: { value: 'Charlie' } });
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });

    const submitBtn = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitBtn);

    expect(screen.queryByText(/full name is required/i)).not.toBeInTheDocument();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    
    expect(nameInput).toHaveAttribute('aria-invalid', 'false');
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('submits successfully when validation passes', () => {
    const handleSubmit = vi.fn();
    render(<SettingsForm onSubmit={handleSubmit} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const themeSelect = screen.getByLabelText(/theme/i);

    fireEvent.change(nameInput, { target: { value: '  David Miller  ' } });
    fireEvent.change(emailInput, { target: { value: 'david@example.co.uk' } });
    fireEvent.change(themeSelect, { target: { value: 'dark' } });

    const submitBtn = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitBtn);

    expect(screen.queryByText(/is required/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/enter a valid email address/i)).not.toBeInTheDocument();

    expect(screen.getByText(/settings saved successfully/i)).toBeInTheDocument();
    
    // Checked trimmed output
    expect(handleSubmit).toHaveBeenCalledWith({
      fullName: 'David Miller',
      email: 'david@example.co.uk',
      theme: 'dark',
    });
  });

  it('safely handles missing or invalid initialValue props (edge cases)', () => {
    const initialValues = {
      fullName: null,
      email: undefined,
      theme: 'invalid-theme-value',
    };
    render(<SettingsForm initialValues={initialValues} />);

    expect(screen.getByLabelText(/full name/i)).toHaveValue('');
    expect(screen.getByLabelText(/email/i)).toHaveValue('');
    // Falls back to light
    expect(screen.getByLabelText(/theme/i)).toHaveValue('light');
  });
});

describe('validateSettingsForm utility function', () => {
  it('identifies invalid states correctly', () => {
    const errorsEmpty = validateSettingsForm({});
    expect(errorsEmpty.fullName).toBeDefined();
    expect(errorsEmpty.email).toBeDefined();

    const errorsInvalidEmail = validateSettingsForm({ fullName: 'Alice', email: 'alice' });
    expect(errorsInvalidEmail.fullName).toBeUndefined();
    expect(errorsInvalidEmail.email).toBeDefined();

    const errorsValid = validateSettingsForm({ fullName: 'Alice', email: 'alice@example.com' });
    expect(Object.keys(errorsValid).length).toBe(0);
  });
});
