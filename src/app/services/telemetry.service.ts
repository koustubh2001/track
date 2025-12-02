import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, interval, map, merge, of, scan, shareReplay, startWith, switchMap, takeUntil, tap } from 'rxjs';
import { TelemetryEvent, VehicleTelemetry, VehicleStatus } from '../models/vehicle';

@Injectable({ providedIn: 'root' })
export class TelemetryService {
  private http = inject(HttpClient);

  private stop$ = new Subject<void>();
  private vehiclesState = signal<Map<string, VehicleTelemetry>>(new Map());

  streamVehicles(): Observable<VehicleTelemetry[]> {
    const sse$ = this.connectSSE('http://localhost:8080/api/vehicles/stream');
    const ws$ = this.connectWS('ws://localhost:8080/telemetry');
    const mock$ = this.mockTelemetry();

    const source$ = merge(sse$, ws$).pipe(
      startWith({ type: 'snapshot', vehicles: [] } as TelemetryEvent),
      switchMap(ev => (ev.vehicles.length ? of(ev) : mock$))
    );

    return source$.pipe(
      scan((acc, ev) => {
        const next = new Map(acc);
        for (const v of ev.vehicles) next.set(v.id, v);
        this.vehiclesState.set(next);
        return next;
      }, new Map<string, VehicleTelemetry>()),
      map(m => Array.from(m.values())),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }

  get snapshot(): VehicleTelemetry[] {
    return Array.from(this.vehiclesState().values());
  }

  private connectSSE(url: string): Observable<TelemetryEvent> {
    return new Observable<TelemetryEvent>((observer) => {
      let teardown: () => void = () => {};
      try {
        const es = new EventSource(url);
        es.onmessage = (e) => {
          try {
            const data = JSON.parse(e.data) as TelemetryEvent;
            observer.next(data);
          } catch {}
        };
        es.onerror = () => {
          observer.complete();
          es.close();
        };
        teardown = () => es.close();
      } catch {
        observer.complete();
      }
      return teardown;
    });
  }

  private connectWS(url: string): Observable<TelemetryEvent> {
    return new Observable<TelemetryEvent>((observer) => {
      let teardown: () => void = () => {};
      try {
        const ws = new WebSocket(url);
        ws.onmessage = (e) => {
          try {
            const data = JSON.parse(e.data) as TelemetryEvent;
            observer.next(data);
          } catch {}
        };
        ws.onerror = () => {
          observer.complete();
          ws.close();
        };
        ws.onclose = () => observer.complete();
        teardown = () => ws.close();
      } catch {
        observer.complete();
      }
      return teardown;
    });
  }

  private mockTelemetry(): Observable<TelemetryEvent> {
    const center = { lat: 37.7749, lng: -122.4194 };
    const seed: VehicleTelemetry[] = Array.from({ length: 200 }, (_, i) => ({
      id: `veh-${i + 1}`,
      lat: center.lat + (Math.random() - 0.5) * 0.4,
      lng: center.lng + (Math.random() - 0.5) * 0.4,
      speedKph: Math.round(Math.random() * 60),
      headingDeg: Math.round(Math.random() * 360),
      status: (['idle', 'enroute', 'delayed'] as VehicleStatus[])[Math.floor(Math.random() * 3)],
      lastUpdateTs: Date.now() - Math.floor(Math.random() * 60000),
      etaMinutes: 10 + Math.floor(Math.random() * 50)
    }));

    return interval(1000).pipe(
      startWith(0),
      scan((vehicles) => {
        for (const v of vehicles) {
          const dLat = (Math.random() - 0.5) * 0.001;
          const dLng = (Math.random() - 0.5) * 0.0015;
          v.lat += dLat;
          v.lng += dLng;
          v.speedKph = Math.max(0, Math.min(90, v.speedKph + (Math.random() - 0.5) * 5));
          v.headingDeg = (v.headingDeg + Math.random() * 10) % 360;
          v.lastUpdateTs = Date.now();
          if (Math.random() < 0.01) v.status = 'delayed';
          if (Math.random() < 0.02) v.status = 'enroute';
          v.etaMinutes = Math.max(1, (v.etaMinutes ?? 20) + (Math.random() - 0.5) * 2);
        }
        return vehicles;
      }, seed),
      map((vehicles) => ({ type: 'update', vehicles }))
    );
  }
}
