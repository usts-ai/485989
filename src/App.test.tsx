import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre de migration Joomla', () => {
  render(<App />);
  const titleElement = screen.getByText(/Modernisez/i);
  expect(titleElement).toBeInTheDocument();
});
