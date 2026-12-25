import { useParams } from 'react-router';
import { CaseStudyView, caseStudies } from '@/features/case-studies';
import { NotFoundPage } from '@/features/not-found';
import { ProjectDetailPage as ProjectDetail, projects } from '@/features/projects';

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) return <NotFoundPage />;

  const caseStudy = caseStudies.find((item) => item.projectId === project.id);

  return (
    <div className="space-y-6">
      <ProjectDetail project={project} />
      <CaseStudyView
        {...(caseStudy ? { caseStudy } : {})}
        comingSoon={project.caseStudy === 'soon'}
      />
    </div>
  );
}
