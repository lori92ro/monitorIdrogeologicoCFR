export enum SensorType {
  IDRO = 'idro',
  PLUVIO = 'pluvio',
  TERMO = 'termo',
  ANEMO = 'anemo',
  IGRO = 'igro',
  NIVO = 'nivo',
}

export interface Station {
  id: number;
  stationId: string;
  sensorType: SensorType;
  name: string;
  provincia?: string;
  comune?: string;
  siglaZona?: string;
  fiume?: string;
  lat: number;
  lon: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
