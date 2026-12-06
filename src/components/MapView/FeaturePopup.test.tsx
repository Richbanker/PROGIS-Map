import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FeaturePopup } from './FeaturePopup';

afterEach(cleanup);

describe('FeaturePopup', () => {
  it('preserves zero and false instead of displaying placeholders', () => {
    render(<FeaturePopup data={{ count: 0, active: false }} />);
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('false')).toBeInTheDocument();
    expect(screen.queryByText('—')).not.toBeInTheDocument();
  });

  it('renders missing values and serializes nested attributes', () => {
    render(<FeaturePopup data={{ absent: null, blank: '', nested: { a: 1 } }} />);
    expect(screen.getAllByText('—')).toHaveLength(2);
    expect(screen.getByText('{"a":1}')).toBeInTheDocument();
  });

  it('replaces attributes when the selected object changes', () => {
    const { rerender } = render(<FeaturePopup data={{ old: 'previous value' }} />);
    rerender(<FeaturePopup data={{ current: 'new value' }} />);
    expect(screen.queryByText('previous value')).not.toBeInTheDocument();
    expect(screen.getByText('new value')).toBeInTheDocument();
  });
});
