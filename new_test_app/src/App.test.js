import { render, screen } from '@testing-library/react';
import App from './App';

test('renders App Component', () => {
  render(<App />);
  const headingElement = screen.getByText(/React Testing With VITE/i);
  expect(headingElement).toBeInTheDocument();
});