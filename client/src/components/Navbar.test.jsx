import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import Navbar from './Navbar';

test('Affiche le titre de l\'application dans la Navbar', () => {
  render(
    <BrowserRouter>
      <Navbar />
    </BrowserRouter>
  );
  const titleElement = screen.getByText(/TechNova Notes/i);
  expect(titleElement).toBeInTheDocument();
});