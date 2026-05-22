import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from '@/components/ErrorBoundary';

function Boom(): React.ReactElement {
  throw new Error('Test crash');
}

describe('ErrorBoundary', () => {
  // Silence expected error logs from React
  const originalError = console.error;
  beforeAll(() => {
    console.error = jest.fn();
  });
  afterAll(() => {
    console.error = originalError;
  });

  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>Happy path</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Happy path')).toBeInTheDocument();
  });

  it('catches errors and shows fallback UI', () => {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(/something went wrong/i);
    expect(screen.getByText(/test crash/i)).toBeInTheDocument();
  });

  it('renders a custom fallback when provided', () => {
    render(
      <ErrorBoundary fallback={<p>Custom fallback</p>}>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByText('Custom fallback')).toBeInTheDocument();
  });

  it('exposes a recovery button that the user can activate', async () => {
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    const button = screen.getByRole('button', { name: /try again/i });
    expect(button).toBeInTheDocument();
    await user.click(button);
    // After click, state is reset; component would re-render children on next parent update.
    // We only verify the button is accessible and clickable here.
  });
});
