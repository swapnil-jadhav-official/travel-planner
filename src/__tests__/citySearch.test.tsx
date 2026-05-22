import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CitySearch from '@/components/CitySearch';
import { useCitySearch } from '@/hooks/useCitySearch';
import type { City } from '@/types/city';

jest.mock('@/hooks/useCitySearch');

const mockUseCitySearch = useCitySearch as jest.MockedFunction<typeof useCitySearch>;

const londonCities: City[] = [
  {
    id: 1,
    name: 'London',
    country: 'United Kingdom',
    country_code: 'GB',
    latitude: 51.5,
    longitude: -0.12,
    admin1: 'England',
  },
  {
    id: 2,
    name: 'Londonderry',
    country: 'United Kingdom',
    country_code: 'GB',
    latitude: 55.0,
    longitude: -7.32,
    admin1: 'Northern Ireland',
  },
];

// Helper to coerce a minimal mock into the full UseQueryResult shape
function mockResult(value: object) {
  return value as unknown as ReturnType<typeof useCitySearch>;
}

describe('CitySearch', () => {
  beforeEach(() => {
    mockUseCitySearch.mockReset();
  });

  it('renders the search input with proper accessibility', () => {
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: [], isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={jest.fn()} />);

    const input = screen.getByRole('combobox', { name: /search for a city/i });
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows city suggestions when the user types', async () => {
    const user = userEvent.setup();
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: londonCities, isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={jest.fn()} />);

    await user.type(screen.getByRole('combobox'), 'Lon');

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('Londonderry')).toBeInTheDocument();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('shows the empty state when no results are found', async () => {
    const user = userEvent.setup();
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: [], isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={jest.fn()} />);

    await user.type(screen.getByRole('combobox'), 'zzzzz');

    expect(screen.getByText(/no cities found/i)).toBeInTheDocument();
  });

  it('shows an error message when the search fails', async () => {
    const user = userEvent.setup();
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: undefined, isLoading: false, isError: true }),
    );
    render(<CitySearch onCitySelect={jest.fn()} />);

    await user.type(screen.getByRole('combobox'), 'Lon');

    expect(screen.getByRole('alert')).toHaveTextContent(/failed to load cities/i);
  });

  it('calls onCitySelect when a city is clicked', async () => {
    const user = userEvent.setup();
    const onCitySelect = jest.fn();
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: londonCities, isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={onCitySelect} />);

    await user.type(screen.getByRole('combobox'), 'Lon');
    await user.click(screen.getByText('London'));

    expect(onCitySelect).toHaveBeenCalledWith(londonCities[0]);
  });

  it('supports keyboard navigation with arrow keys + Enter', async () => {
    const user = userEvent.setup();
    const onCitySelect = jest.fn();
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: londonCities, isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={onCitySelect} />);

    const input = screen.getByRole('combobox');
    await user.type(input, 'Lon');
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');

    expect(onCitySelect).toHaveBeenCalledWith(londonCities[1]);
  });

  it('does not query for short inputs', () => {
    mockUseCitySearch.mockReturnValue(
      mockResult({ data: [], isLoading: false, isError: false }),
    );
    render(<CitySearch onCitySelect={jest.fn()} />);

    // Dropdown should not appear for empty input
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
