import { Component, OnInit } from '@angular/core';
import { HistoryService } from '../../services/history.service';
import { DecisionResult } from '../../services/decision.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: false,
})
export class HistoryPage implements OnInit {
  history: DecisionResult[] = [];

  constructor(
    private historyService: HistoryService,
    private navCtrl: NavController
  ) { }

  async ngOnInit() {
    await this.loadHistory();
  }

  async ionViewWillEnter() {
    await this.loadHistory();
  }

  async loadHistory() {
    this.history = await this.historyService.getHistory();
  }

  viewDetail(id: string) {
    this.navCtrl.navigateForward(`/history-detail`, {
      queryParams: { id }
    });
  }

  goBack() {
    this.navCtrl.back();
  }

  async clearHistory() {
    await this.historyService.clearHistory();
    this.history = [];
  }
}
