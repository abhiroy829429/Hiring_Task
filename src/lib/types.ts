export type IntradayPoint = {
  date: string; // ISO string or time
  close: number;
  open?: number;
  high?: number;
  low?: number;
  volume?: number;
};

export type Metric = {
  id: string;
  name: string;
  value: number;
};


