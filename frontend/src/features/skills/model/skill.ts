export type SkillLevel = 'core' | 'complementary';

export interface Skill {
  readonly name: string;
  readonly level: SkillLevel;
}

export interface SkillCategory {
  readonly id: string;
  readonly name: string;
  readonly skills: readonly Skill[];
}
