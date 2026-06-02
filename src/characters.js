class MagicCharacter {
  constructor(name) {
    this.name = name;
    this._baseAttack = 0;
    this._stoned = false;
    this._distance = 1; // По умолчанию дистанция 1 клетка
  }

  // Сеттер и геттер для дурмана (stoned)
  set stoned(value) {
    this._stoned = Boolean(value);
  }

  get stoned() {
    return this._stoned;
  }

  // Установка и получение дистанции до цели
  set distance(value) {
    this._distance = value;
  }

  get distance() {
    return this._distance;
  }

  // Сеттер для базовой атаки
  set attack(value) {
    this._baseAttack = value;
  }

  // Геттер для расчета финальной атаки с учетом расстояния и дурмана
  get attack() {
    // 1. Линейный спад: 1 клетка = 100%, 5 клетка = 60% (шаг 10% за клетку)
    const factor = 1.1 - 0.1 * this._distance;
    let currentAttack = this._baseAttack * Math.max(0, factor);

    // 2. Влияние дурмана (stoned)
    if (this._stoned) {
      currentAttack -= Math.log2(this._distance) * 5;
    }

    // Сила атаки не может стать отрицательной
    return currentAttack < 0 ? 0 : Math.round(currentAttack);
  }
}

// Наследуемые классы персонажей
export class Magician extends MagicCharacter {
  constructor(name) {
    super(name);
  }
}

export class Daemon extends MagicCharacter {
  constructor(name) {
    super(name);
  }
}
