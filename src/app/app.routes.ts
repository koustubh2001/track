import { Routes } from '@angular/router';
import { MapDashboardComponent } from './components/map-dashboard/map-dashboard';
import { MapOverviewPageComponent } from './pages/map-overview/map-overview.page';
import { VehiclesPageComponent } from './pages/vehicles/vehicles.page';
import { DriversPageComponent } from './pages/drivers/drivers.page';
import { SchedulePageComponent } from './pages/schedule/schedule.page';
import { LogbooksPageComponent } from './pages/logbooks/logbooks.page';
import { ReportsPageComponent } from './pages/reports/reports.page';
import { SettingsPageComponent } from './pages/settings/settings.page';
import { DownloadPageComponent } from './pages/download/download.page';
import { LogoutPageComponent } from './pages/logout/logout.page';

export const routes: Routes = [
  { path: '', component: MapDashboardComponent },
  { path: 'map-overview', component: MapOverviewPageComponent },
  { path: 'vehicles', component: VehiclesPageComponent },
  { path: 'drivers', component: DriversPageComponent },
  { path: 'schedule', component: SchedulePageComponent },
  { path: 'logbooks', component: LogbooksPageComponent },
  { path: 'reports', component: ReportsPageComponent },
  { path: 'settings', component: SettingsPageComponent },
  { path: 'download', component: DownloadPageComponent },
  { path: 'logout', component: LogoutPageComponent }
];
