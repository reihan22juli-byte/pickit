import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DecisionService, DecisionResult, Option } from '../../services/decision.service';
import { HistoryService } from '../../services/history.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: false,
})
export class ResultPage implements OnInit {
  options: Option[] = [];
  winner: Option | null = null;
  isLoading = true;

  constructor(
    private router: Router,
    private decisionService: DecisionService,
    private historyService: HistoryService,
    private navCtrl: NavController
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.options = navigation.extras.state['options'];
    }
  }

  ngOnInit() {
    if (this.options.length === 0) {
      this.navCtrl.navigateRoot('/home');
      return;
    }

    // Simulate "thinking" animation
    setTimeout(() => {
      this.generateResult();
    }, 2000);
  }

  generateResult() {
    this.winner = this.decisionService.pickWinner(this.options);
    this.isLoading = false;

    // Save to history
    const result: DecisionResult = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(),
      options: this.options,
      winner: this.winner
    };
    this.historyService.saveResult(result);
  }

  ulangi() {
    this.isLoading = true;
    this.winner = null;
    setTimeout(() => {
      this.generateResult();
    }, 1500);
  }

  kembali() {
    this.navCtrl.navigateRoot('/home');
  }
}
