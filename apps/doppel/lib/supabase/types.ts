export type IntakeStatus =
  | 'new'
  | 'reviewing'
  | 'scheduled'
  | 'in_progress'
  | 'delivered';

export interface IntakeSubmission {
  id: string;
  created_at: string;
  status: IntakeStatus;
  payload: Record<string, unknown>;
}
