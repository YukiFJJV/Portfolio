export type ProjectStatus = 'completed' | 'in-progress' | 'planned';
export type ProjectKind = 'personal' | 'academic' | 'organization';

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly status: ProjectStatus;
  readonly kind: ProjectKind;
  readonly summary: string;
  readonly details: readonly string[];
  readonly tech: readonly string[];
  readonly demoUrl?: string;
  readonly repoUrl?: string;
  readonly caseStudy?: 'soon';
  readonly featured?: true;
}
