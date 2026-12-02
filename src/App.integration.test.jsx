
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('StudentHub Integration Tests', () => {
  it('registers a new student and updates dashboard statistics', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByPlaceholderText('Student full name'),
      'David Wilson'
    );

    await user.type(
      screen.getByPlaceholderText('Email address'),
      'david@example.com'
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'Computer Science'
    );

    await user.click(
      screen.getByRole('button', { name: 'Add Student' })
    );

    expect(screen.getByText('David Wilson')).toBeInTheDocument();
    expect(screen.getByText('david@example.com')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: '4' })
    ).toBeInTheDocument();
  });

  it('searches for a student by name', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByRole('searchbox', { name: 'Search students' }),
      'Mary'
    );

    expect(screen.getByText('Mary James')).toBeInTheDocument();
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });

  it('deletes a student and updates the total count', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Delete John Doe' })
    );

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: '2' })
    ).toBeInTheDocument();
  });

  it('clears the registration form after adding a student', async () => {
    const user = userEvent.setup();

    render(<App />);

    const nameInput = screen.getByPlaceholderText('Student full name');
    const emailInput = screen.getByPlaceholderText('Email address');

    await user.type(nameInput, 'David Wilson');
    await user.type(emailInput, 'david@example.com');

    await user.selectOptions(
      screen.getByRole('combobox'),
      'Computer Science'
    );

    await user.click(
      screen.getByRole('button', { name: 'Add Student' })
    );

    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
  });
});
