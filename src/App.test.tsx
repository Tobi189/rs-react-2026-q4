import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

describe('App', () => {
  it('displays the submitted city and default units', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Tbilisi');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByText('You searched for Tbilisi (metric)')).toBeInTheDocument();
  });
});
