import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { DecisionResult } from './decision.service';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private readonly STORAGE_KEY = 'pickit_history';

  constructor() { }

  async saveResult(result: DecisionResult): Promise<void> {
    const history = await this.getHistory();
    history.unshift(result); // Add to the beginning
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(history)
    });
  }

  async getHistory(): Promise<DecisionResult[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (!value) {
      return [];
    }
    const history = JSON.parse(value);
    // Convert date strings back to Date objects
    return history.map((item: any) => ({
      ...item,
      date: new Date(item.date)
    }));
  }

  async getResultById(id: string): Promise<DecisionResult | undefined> {
    const history = await this.getHistory();
    return history.find(item => item.id === id);
  }

  async clearHistory(): Promise<void> {
    await Preferences.remove({ key: this.STORAGE_KEY });
  }
}
