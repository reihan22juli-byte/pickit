import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HistoryService } from '../../services/history.service';
import { DecisionResult } from '../../services/decision.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-history-detail',
  templateUrl: './history-detail.page.html',
  styleUrls: ['./history-detail.page.scss'],
  standalone: false,
})
export class HistoryDetailPage implements OnInit {
  result: DecisionResult | undefined;

  constructor(
    private route: ActivatedRoute,
    private historyService: HistoryService,
    private navCtrl: NavController
  ) { }

  async ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) {
      this.result = await this.historyService.getResultById(id);
    }

    if (!this.result) {
      this.navCtrl.back();
    }
  }

  goBack() {
    this.navCtrl.back();
  }
}
