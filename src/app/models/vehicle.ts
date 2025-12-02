export type VehicleStatus = 'idle' | 'enroute' | 'delayed' | 'arrived';

export interface VehicleTelemetry {
  id: string;
  lat: number;
  lng: number;
  speedKph: number;
  headingDeg: number;
  status: VehicleStatus;
  lastUpdateTs: number;
  etaMinutes?: number;
}

export interface TelemetryEvent {
  type: 'snapshot' | 'update';
  vehicles: VehicleTelemetry[];
}

