import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FeaturePopup } from './FeaturePopup';

afterEach(cleanup);

describe('FeaturePopup', () => {
  it('preserves zero and false instead of displaying placeholders', () => {
    render(<FeaturePopup data={{ count: 0, active: false }} />);
    expect(screen.getByText('0')).toBeTruthy();
    expect(screen.getByText('false')).toBeTruthy();
    expect(screen.queryByText('—')).toBeNull();
  });

  it('renders missing values and serializes nested attributes', () => {
    render(<FeaturePopup data={{ absent: null, blank: '', nested: { a: 1 } }} />);
    expect(screen.getAllByText('—')).toHaveLength(2);
    expect(screen.getByText('{"a":1}')).toBeTruthy();
  });

  it('replaces attributes when the selected object changes', () => {
    const { rerender } = render(<FeaturePopup data={{ old: 'previous value' }} />);
    rerender(<FeaturePopup data={{ current: 'new value' }} />);
    expect(screen.queryByText('previous value')).toBeNull();
    expect(screen.getByText('new value')).toBeTruthy();
  });
});
