import { Injectable } from '@angular/core';

export interface Option {
  id: string;
  name: string;
  weight?: number;
}

export interface DecisionResult {
  id: string;
  date: Date;
  options: Option[];
  winner: Option;
}

@Injectable({
  providedIn: 'root'
})
export class DecisionService {

  constructor() { }

  /**
   * Selects a winner from the options using weighted random logic.
   * If no weights are provided, it performs a standard random selection.
   */
  pickWinner(options: Option[]): Option {
    if (options.length === 0) {
      throw new Error('No options provided');
    }

    // Check if any option has a weight
    const hasWeights = options.some(opt => opt.weight && opt.weight > 0);

    if (!hasWeights) {
      // Standard random
      const randomIndex = Math.floor(Math.random() * options.length);
      return options[randomIndex];
    }

    // Weighted random
    const totalWeight = options.reduce((sum, opt) => sum + (opt.weight || 1), 0);
    let randomNum = Math.random() * totalWeight;

    for (const option of options) {
      const weight = option.weight || 1;
      if (randomNum < weight) {
        return option;
      }
      randomNum -= weight;
    }

    return options[options.length - 1]; // Fallback
  }
}
