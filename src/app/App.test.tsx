import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the map inside a single main landmark', () => {
    render(<App />);
    const main = screen.getByRole('main');
    const map = main.querySelector('.leaflet-container');
    expect(map).toBeTruthy();
  });
});
