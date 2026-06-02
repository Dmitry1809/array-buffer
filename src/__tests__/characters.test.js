/* global describe, test, expect, beforeEach */
import { Magician, Daemon } from '../characters';

describe('Magic Characters Attack & Stoned Mechanics', () => {
  let magician;
  let daemon;

  beforeEach(() => {
    magician = new Magician('Gendalf');
    daemon = new Daemon('Diablo');
  });

  test('should correctly get and set stoned state', () => {
    magician.stoned = true;
    expect(magician.stoned).toBe(true);

    magician.stoned = false;
    expect(magician.stoned).toBe(false);
  });

  test('should correctly handle distance get and set', () => {
    magician.distance = 3;
    expect(magician.distance).toBe(3);
  });

  test('should calculate correct linear attack without stoned (Example: 2nd cell)', () => {
    magician.attack = 100;
    magician.distance = 2;
    // 100 * (1.1 - 0.1 * 2) = 100 * 0.9 = 90
    expect(magician.attack).toBe(90);
  });

  test('should calculate correct attack with stoned (Example from prompt: 2nd cell)', () => {
    magician.attack = 100;
    magician.distance = 2;
    magician.stoned = true;
    // Линейный: 90. Дурман: 90 - Math.log2(2) * 5 = 90 - 5 = 85
    expect(magician.attack).toBe(85);
  });

  test('should calculate correct attack for Daemon on cell 5 with stoned', () => {
    daemon.attack = 100;
    daemon.distance = 5;
    daemon.stoned = true;
    // Линейный: 100 * 0.6 = 60
    // Дурман: 60 - Math.log2(5) * 5 = 60 - ~11.6 = ~48.4 -> 48
    expect(daemon.attack).toBe(48);
  });

  test('should return 0 if attack drops below zero', () => {
    magician.attack = 10;
    magician.distance = 11; // Линейный множитель уходит в 0
    magician.stoned = true;
    expect(magician.attack).toBe(0);
  });
});
