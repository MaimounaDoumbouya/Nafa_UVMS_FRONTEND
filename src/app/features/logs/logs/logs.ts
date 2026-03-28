import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LogAuditService } from '../../../core/services/logs-audit';
import { LogAudit } from '../../../core/models/logs-audit';

@Component({
  selector: 'app-log-audit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logs.html'
})
export class LogsComponent implements OnInit {

  logs: LogAudit[] = [];
  filteredLogs: LogAudit[] = [];

  // Pagination
  currentPage = 1;
  lastPage = 1;
  total = 0;

  // Filtres
  filterUser = '';
  filterAction = '';
  filterEntite = '';
  filterIp = '';
  filterDate = '';

  // Modal JSON
  showJsonModal = false;
  selectedJson: any = null;

  constructor(
    private logService: LogAuditService
  ) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  // Charger logs
    loadLogs(page = 1) {

    this.logService.getLogs(page).subscribe(res => {

      this.logs = res.data;
      this.filteredLogs = [...this.logs];

      this.currentPage = res.current_page;
      this.lastPage = res.last_page;
      this.total = res.total;

      this.applyFilters();
    });
  }

  // Filtres
  applyFilters() {

    this.filteredLogs = this.logs.filter(log => {

      const user =
        log.user?.name?.toLowerCase() || '';

      return (

        user.includes(this.filterUser.toLowerCase()) &&

        log.action
          .toLowerCase()
          .includes(this.filterAction.toLowerCase()) &&

        log.entite
          .toLowerCase()
          .includes(this.filterEntite.toLowerCase()) &&

        (log.ip || '')
          .toLowerCase()
          .includes(this.filterIp.toLowerCase()) &&

        (!this.filterDate ||
          log.created_at.startsWith(this.filterDate))
      );
    });
  }

  // Pagination
  changePage(page: number) {

    if (page < 1 || page > this.lastPage) return;

    this.loadLogs(page);
  }

  // Modal JSON
  openJson(data: any) {

    this.selectedJson = data;
    this.showJsonModal = true;
  }

  closeJson() {
    this.showJsonModal = false;
    this.selectedJson = null;
  }

}
