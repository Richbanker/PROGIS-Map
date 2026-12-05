import { beforeEach, describe, expect, it } from 'vitest';
import { useSelection } from './selection';

beforeEach(() => {
  useSelection.setState({ selected: null, highlightId: null });
});

describe('map selection', () => {
  it('replaces the selected feature when another one is chosen', () => {
    const first = { layerId: 'roads', featureId: 1, properties: { name: 'First' } };
    const second = { layerId: 'buildings', featureId: 2, properties: { name: 'Second' } };
    useSelection.getState().setSelected(first);
    expect(useSelection.getState().selected).toEqual(first);
    useSelection.getState().setSelected(second);
    expect(useSelection.getState().selected).toEqual(second);
  });

  it('preserves a numeric feature identifier equal to zero', () => {
    useSelection.getState().setHighlightId(0);
    expect(useSelection.getState().highlightId).toBe(0);
  });

  it('clears selection and highlight when both reset actions are called', () => {
    useSelection.getState().setSelected({ layerId: 'roads', featureId: 1, properties: {} });
    useSelection.getState().setHighlightId(1);
    useSelection.getState().setSelected(null);
    useSelection.getState().setHighlightId(null);
    expect(useSelection.getState().selected).toBeNull();
    expect(useSelection.getState().highlightId).toBeNull();
  });
});
