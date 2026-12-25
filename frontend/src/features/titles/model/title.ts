export interface Certificate {
  readonly id: string;
  readonly provider: string;
  readonly title: string;
  readonly completedOn?: string;
  readonly url?: string;
}

export interface TitleCategory {
  readonly id: string;
  readonly name: string;
  readonly certificates: readonly Certificate[];
}
