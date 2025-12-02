import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TelemetryService } from '../../services/telemetry.service';
import { VehicleTelemetry } from '../../models/vehicle';
import maplibregl, { Map as MlMap, Marker, LngLatLike } from 'maplibre-gl';
import Supercluster from 'supercluster';

@Component({
  selector: 'app-map-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './map-dashboard.html',
  styleUrl: './map-dashboard.scss'
})
export class MapDashboardComponent implements OnInit {
  private telemetry = inject(TelemetryService);

  protected vehicles = signal<VehicleTelemetry[]>([]);
  protected statusFilter = signal<'all' | 'idle' | 'enroute' | 'delayed' | 'arrived'>('all');
  protected avgSpeed = signal(0);
  protected counts = signal<{ all: number; idle: number; enroute: number; delayed: number; arrived?: number }>({ all: 0, idle: 0, enroute: 0, delayed: 0, arrived: 0 });

  private map?: MlMap;
  private markers = new Map<string, Marker>();

  private cluster = new Supercluster({ radius: 60, maxZoom: 16 });

  ngOnInit(): void {
    this.initMap();
    this.telemetry.streamVehicles().subscribe((list) => {
      this.vehicles.set(list);
      this.updateStats(list);
      this.renderMarkers(list);
    });
  }

  protected getCount(kind: 'all' | 'idle' | 'enroute' | 'delayed' | 'arrived'): number {
    const c = this.counts();
    return (c as any)[kind] || 0;
  }

  protected ratio(kind: 'idle' | 'enroute' | 'delayed'): number {
    const total = this.getCount('all');
    const val = this.getCount(kind);
    return total ? Math.round((val / total) * 100) : 0;
  }

  private initMap() {
    this.map = new maplibregl.Map({
      container: 'mapCard',
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-122.4194, 37.7749],
      zoom: 11
    });
    this.map.addControl(new maplibregl.NavigationControl(), 'top-right');
  }

  private renderMarkers(list: VehicleTelemetry[]) {
    if (!this.map) return;

    const filtered = list.filter(v => this.statusFilter() === 'all' || v.status === this.statusFilter());

    // Update or create markers
    for (const v of filtered) {
      const existing = this.markers.get(v.id);
      const el = this.markerElementFor(v);
      if (existing) {
        existing.setLngLat([v.lng, v.lat]);
        existing.getElement().innerHTML = el.innerHTML;
      } else {
        const m = new Marker({ element: el }).setLngLat([v.lng, v.lat]).addTo(this.map);
        this.markers.set(v.id, m);
      }
    }

    // Remove markers not in filtered
    for (const [id, m] of Array.from(this.markers.entries())) {
      if (!filtered.find(v => v.id === id)) {
        m.remove();
        this.markers.delete(id);
      }
    }
  }

  protected setFilter(status: 'all' | 'idle' | 'enroute' | 'delayed' | 'arrived') {
    this.statusFilter.set(status);
    this.renderMarkers(this.vehicles());
  }

  private updateStats(list: VehicleTelemetry[]) {
    const counts: { all: number; idle: number; enroute: number; delayed: number; arrived?: number } = { all: list.length, idle: 0, enroute: 0, delayed: 0, arrived: 0 };
    const avg = list.reduce((s, v) => s + v.speedKph, 0) / (list.length || 1);
    for (const v of list) counts[v.status] = (counts[v.status] || 0) + 1;
    this.counts.set(counts);
    this.avgSpeed.set(Math.round(avg));
  }

  private markerElementFor(v: VehicleTelemetry): HTMLElement {
    const el = document.createElement('div');
    const color = v.status === 'delayed' ? '#ff4d4d' : v.status === 'enroute' ? '#4caf50' : '#999999';
    el.className = 'vehicle-marker';
    el.innerHTML = `
      <div class="dot" style="background:${color}"></div>
      <div class="bubble">
        <div class="row"><strong>${v.id}</strong><span>${v.speedKph} km/h</span></div>
        <div class="row"><span>Status: ${v.status}</span><span>ETA: ${Math.round(v.etaMinutes ?? 0)}m</span></div>
      </div>
    `;
    return el;
  }
}
