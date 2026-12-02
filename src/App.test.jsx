
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('StudentHub Application', () => {
  it('renders the application heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'StudentHub' })
    ).toBeInTheDocument();
  });

  it('displays the dashboard welcome message', () => {
  render(<App />);

  expect(
    screen.getByText(/Welcome back!/i)
  ).toBeInTheDocument();
});
});
