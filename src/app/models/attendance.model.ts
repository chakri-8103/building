export type AttendanceStatus = 'present' | 'absent' | 'half-day';

export interface Attendance {
  id: number;
  personId: number;
  buildingId: number;
  date: string;
  status: AttendanceStatus;
  hoursWorked?: number;
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}
