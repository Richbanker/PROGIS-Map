import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getFeature } from './wfs';

const { get } = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock('@/utils/http', () => ({ http: { get } }));

describe('getFeature (WFS 2.0)', () => {
  beforeEach(() => { get.mockReset(); });

  it('encodes the layer name and returns the response data', async () => {
    const data = { type: 'FeatureCollection', features: [] };
    get.mockResolvedValue({ data });
    const result = await getFeature({ url: 'https://example.test/wfs', typeName: 'demo:roads & paths' });
    expect(result).toBe(data);
    const requestUrl = get.mock.calls[0]?.[0];
    expect(typeof requestUrl).toBe('string');
    if (typeof requestUrl !== 'string') throw new Error('Expected WFS request URL');
    const url = new URL(requestUrl);
    expect(url.searchParams.get('service')).toBe('WFS');
    expect(url.searchParams.get('request')).toBe('GetFeature');
    expect(url.searchParams.get('version')).toBe('2.0.0');
    expect(url.searchParams.get('typeNames')).toBe('demo:roads & paths');
    expect(url.searchParams.get('srsName')).toBe('EPSG:3857');
  });

  it('preserves explicit CRS and additional parameters including zero', async () => {
    get.mockResolvedValue({ data: {} });
    await getFeature({
      url: 'https://example.test/wfs',
      typeName: 'roads',
      crs: 'EPSG:4326',
      extraParams: { startIndex: 0, CQL_FILTER: "name = 'A & B'" },
    });
    const requestUrl = get.mock.calls[0]?.[0];
    expect(typeof requestUrl).toBe('string');
    if (typeof requestUrl !== 'string') throw new Error('Expected WFS request URL');
    const url = new URL(requestUrl);
    expect(url.searchParams.get('srsName')).toBe('EPSG:4326');
    expect(url.searchParams.get('startIndex')).toBe('0');
    expect(url.searchParams.get('CQL_FILTER')).toBe("name = 'A & B'");
  });

  it('propagates HTTP errors', async () => {
    get.mockRejectedValue(new Error('Network failed'));
    await expect(getFeature({ url: 'https://example.test/wfs', typeName: 'roads' })).rejects.toThrow('Network failed');
  });
});
