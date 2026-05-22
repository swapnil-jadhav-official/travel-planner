'use client';

import { useState, useRef, useCallback, useId } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useCitySearch } from '@/hooks/useCitySearch';
import { MESSAGES } from '@/lib/messages';
import { MIN_SEARCH_LENGTH } from '@/lib/constants';
import type { City } from '@/types/city';

interface CitySearchProps {
  onCitySelect: (city: City) => void;
}

export default function CitySearch({ onCitySelect }: CitySearchProps) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const { data: cities = [], isLoading, isError } = useCitySearch(inputValue);

  const handleSelect = useCallback(
    (city: City) => {
      setInputValue(`${city.name}, ${city.country}`);
      setIsOpen(false);
      setFocusedIndex(-1);
      onCitySelect(city);
    },
    [onCitySelect],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setIsOpen(true);
    setFocusedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || cities.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex((prev) => Math.min(prev + 1, cities.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (focusedIndex >= 0) handleSelect(cities[focusedIndex]);
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const showDropdown = isOpen && inputValue.trim().length >= MIN_SEARCH_LENGTH;
  const showEmpty = showDropdown && !isLoading && !isError && cities.length === 0;

  return (
    <div className="relative w-full">
      <label
        htmlFor="city-search"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {MESSAGES.search.label}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
          <Search className="h-4 w-4" aria-hidden="true" />
        </span>
        <input
          ref={inputRef}
          id="city-search"
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-activedescendant={
            focusedIndex >= 0 ? `city-option-${focusedIndex}` : undefined
          }
          aria-autocomplete="list"
          autoComplete="off"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 150)}
          placeholder={MESSAGES.search.placeholder}
          className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 placeholder:text-gray-400"
        />
        {isLoading && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" aria-label="Loading" role="status" />
          </span>
        )}
      </div>

      {showDropdown && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={MESSAGES.search.suggestionsAriaLabel}
          className="absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          {isError && (
            <li className="px-4 py-3 text-sm text-red-500" role="alert">
              {MESSAGES.search.loadError}
            </li>
          )}

          {showEmpty && (
            <li className="px-4 py-3 text-sm text-gray-500">
              {MESSAGES.search.noResults(inputValue)}
            </li>
          )}

          {cities.map((city, index) => (
            <li
              key={city.id}
              id={`city-option-${index}`}
              role="option"
              aria-selected={index === focusedIndex}
              onMouseDown={() => handleSelect(city)}
              onMouseEnter={() => setFocusedIndex(index)}
              className={`cursor-pointer px-4 py-3 text-sm transition-colors ${
                index === focusedIndex
                  ? 'bg-blue-50 text-blue-900'
                  : 'text-gray-800 hover:bg-gray-50'
              }`}
            >
              <span className="font-medium">{city.name}</span>
              {city.admin1 && (
                <span className="text-gray-500">, {city.admin1}</span>
              )}
              <span className="ml-1 text-gray-400">{city.country}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
