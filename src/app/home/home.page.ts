import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DecisionService, Option } from '../services/decision.service';
import { NavController, ToastController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  isHelpModalOpen = false;
  options: Option[] = [
    { id: '1', name: '', weight: 5 },
    { id: '2', name: '', weight: 5 }
  ];

  constructor(
    private decisionService: DecisionService,
    private router: Router,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  addOption() {
    this.options.push({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      weight: 5
    });
  }

  removeOption(index: number) {
    if (this.options.length > 2) {
      this.options.splice(index, 1);
    } else {
      this.showToast('Minimal 2 pilihan ya!');
    }
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'warning'
    });
    toast.present();
  }

  pilihSekarang() {
    // Validate
    const validOptions = this.options.filter(opt => opt.name.trim().length > 0);
    
    if (validOptions.length < 2) {
      this.showToast('Isi minimal 2 nama pilihan dulu!');
      return;
    }

    // Pass data to result page
    this.navCtrl.navigateForward('/result', {
      state: { options: validOptions }
    });
  }

  goToHistory() {
    this.navCtrl.navigateForward('/history');
  }

  showHelp() {
    this.isHelpModalOpen = true;
  }
}
