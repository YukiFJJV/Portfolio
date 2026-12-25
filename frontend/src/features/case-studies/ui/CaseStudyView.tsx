import type { CaseStudy } from '../model/caseStudy';
import { CaseStudySection } from './CaseStudySection';

interface CaseStudyViewProps {
  readonly caseStudy?: CaseStudy;
  readonly comingSoon?: boolean;
}

function getSections(caseStudy: CaseStudy) {
  return [
    { id: 'problem', title: 'Problema', content: caseStudy.problem },
    { id: 'objectives', title: 'Objetivos', content: caseStudy.objectives?.join(' · ') },
    { id: 'features', title: 'Funcionalidades', content: caseStudy.features?.join(' · ') },
    { id: 'architecture', title: 'Arquitectura', content: caseStudy.architecture },
    { id: 'database', title: 'Base de datos', content: caseStudy.database },
    { id: 'challenges', title: 'Desafíos', content: caseStudy.challenges?.join(' · ') },
    { id: 'decisions', title: 'Decisiones', content: caseStudy.decisions?.join(' · ') },
  ].filter((section) => section.content);
}

export function CaseStudyView({ caseStudy, comingSoon = false }: CaseStudyViewProps) {
  if (comingSoon) {
    return (
      <p className="rounded-xl bg-card-dark border border-card-border p-card-pad">
        Case study: próximamente
      </p>
    );
  }

  if (!caseStudy) return null;

  const sections = getSections(caseStudy);

  if (sections.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {sections.map((section) => (
        <div className="lg:col-span-6" key={section.id}>
          <CaseStudySection title={section.title}>
            <p>{section.content}</p>
          </CaseStudySection>
        </div>
      ))}
    </div>
  );
}
