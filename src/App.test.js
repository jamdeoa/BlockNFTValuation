// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTValuation title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTValuation/i);
    expect(titleElement).toBeInTheDocument();
});
