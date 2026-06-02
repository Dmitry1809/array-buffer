/* global describe, test, expect, beforeEach */
import { ArrayBufferConverter, getBuffer } from '../arrayBufferConverter';

describe('ArrayBufferConverter', () => {
  let converter;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
  });

  test('should correctly load buffer and parse to JSON string', () => {
    const buffer = getBuffer();
    converter.load(buffer);

    const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    const resultString = converter.toString();

    expect(resultString).toBe(expectedString);

    // Дополнительная интеграционная проверка на валидность JSON
    const parsed = JSON.parse(resultString);
    expect(parsed.data.user.name).toBe('Hitman');
    expect(parsed.data.user.level).toBe(10);
  });

  test('should throw an error if toString() called before load()', () => {
    expect(() => {
      converter.toString();
    }).toThrow('Buffer is empty. Load buffer first.');
  });
});
