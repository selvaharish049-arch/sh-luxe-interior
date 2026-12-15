import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Luxe Interiors navbar brand', () => {
  render(<App />);
  const brandElement = screen.getByText(/LUXE INTERIORS/i);
  expect(brandElement).toBeInTheDocument();
});
