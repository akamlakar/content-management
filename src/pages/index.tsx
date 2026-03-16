import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type ProjectItem = {
  title: string;
  description: string;
  link: string;
  status: string;
  techStack: string[];
};

const projects: ProjectItem[] = [
  {
    title: 'Project Alpha',
    description: 'Your first Micro SaaS application. Replace this with your actual project description.',
    link: '/project-alpha/overview',
    status: 'In Development',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Project Beta',
    description: 'Your second Micro SaaS application. Replace this with your actual project description.',
    link: '/project-beta/overview',
    status: 'Planning',
    techStack: ['Vue.js', 'Python', 'MongoDB'],
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Get Started 🚀
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/resources/github-projects-guide"
            style={{marginLeft: '1rem'}}>
            GitHub Projects Guide
          </Link>
        </div>
      </div>
    </header>
  );
}

function ProjectCard({title, description, link, status, techStack}: ProjectItem) {
  return (
    <div className={clsx('col col--6', styles.projectCard)}>
      <div className="card margin-bottom--lg">
        <div className="card__header">
          <Heading as="h3">{title}</Heading>
          <span className={clsx('badge', status === 'In Development' ? 'badge--success' : 'badge--warning')}>
            {status}
          </span>
        </div>
        <div className="card__body">
          <p>{description}</p>
          <div className={styles.techStack}>
            {techStack.map((tech, idx) => (
              <span key={idx} className="badge badge--secondary margin-right--sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="card__footer">
          <Link
            className="button button--primary button--block"
            to={link}>
            View Documentation →
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section className={styles.projects}>
      <div className="container">
        <div className="text--center margin-bottom--xl">
          <Heading as="h2">My Projects</Heading>
          <p className="hero__subtitle">
            Explore documentation for all my Micro SaaS applications
          </p>
        </div>
        <div className="row">
          {projects.map((props, idx) => (
            <ProjectCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className="col col--4">
            <div className="text--center padding-horiz--md">
              <Heading as="h3">📚 Centralized Docs</Heading>
              <p>
                All your project documentation in one place. Easy to navigate, search, and maintain.
              </p>
            </div>
          </div>
          <div className="col col--4">
            <div className="text--center padding-horiz--md">
              <Heading as="h3">✅ Task Management</Heading>
              <p>
                Integrated with GitHub Projects for seamless task tracking and project management.
              </p>
            </div>
          </div>
          <div className="col col--4">
            <div className="text--center padding-horiz--md">
              <Heading as="h3">🚀 Always Updated</Heading>
              <p>
                Auto-deploys on every commit. Your documentation is always in sync with your code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome`}
      description="Central hub for technical documentation and project management">
      <HomepageHeader />
      <main>
        <ProjectsSection />
        <FeaturesSection />
      </main>
    </Layout>
  );
}
