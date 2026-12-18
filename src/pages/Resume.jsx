import Seo from '@/components/Seo/Seo';
import ResumeView from '@/components/Resume/ResumeView';

export default function Resume() {
  return (
    <main id="main" className="page">
      <Seo
        path="/resume"
        title="Resume"
        description="Resume for Salman Ansari, a web developer in Karachi: education, internship, skills, and projects."
      />
      <div className="container">
        <ResumeView heading="h1" />
      </div>
    </main>
  );
}
