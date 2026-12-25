export interface CaseStudy {
  readonly projectId: string;
  readonly problem?: string;
  readonly objectives?: readonly string[];
  readonly features?: readonly string[];
  readonly architecture?: string;
  readonly database?: string;
  readonly challenges?: readonly string[];
  readonly decisions?: readonly string[];
}
