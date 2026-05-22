import { render, screen } from '@testing-library/react';
import ForecastCard from '@/components/ForecastCard';
import type { DailyForecast } from '@/types/weather';

const baseForecast: DailyForecast = {
  date: '2026-05-22',
  weatherCode: 0,
  tempMax: 22,
  tempMin: 14,
  precipitationSum: 0,
  windSpeedMax: 12,
  precipitationProbabilityMax: 10,
};

describe('ForecastCard', () => {
  it('renders the temperature range', () => {
    render(<ForecastCard forecast={baseForecast} />);
    expect(screen.getByText('22°')).toBeInTheDocument();
    expect(screen.getByText(/14°/)).toBeInTheDocument();
  });

  it('renders the weather label for clear sky (code 0)', () => {
    render(<ForecastCard forecast={baseForecast} />);
    expect(screen.getByText('Clear sky')).toBeInTheDocument();
  });

  it('renders rain label for code 63', () => {
    render(<ForecastCard forecast={{ ...baseForecast, weatherCode: 63 }} />);
    expect(screen.getByText('Rain')).toBeInTheDocument();
  });

  it('shows wind speed', () => {
    render(<ForecastCard forecast={baseForecast} />);
    expect(screen.getByText(/12 km\/h/)).toBeInTheDocument();
  });

  it('shows precipitation when greater than zero', () => {
    render(<ForecastCard forecast={{ ...baseForecast, precipitationSum: 4.5 }} />);
    expect(screen.getByText(/4.5 mm/)).toBeInTheDocument();
  });

  it('hides precipitation when zero', () => {
    render(<ForecastCard forecast={baseForecast} />);
    expect(screen.queryByText(/mm/)).not.toBeInTheDocument();
  });

  it('highlights today when isToday is true', () => {
    render(<ForecastCard forecast={baseForecast} isToday />);
    expect(screen.getByText('Today')).toBeInTheDocument();
  });

  it('has an accessible label', () => {
    render(<ForecastCard forecast={baseForecast} />);
    expect(screen.getByRole('article')).toHaveAttribute('aria-label');
  });
});
