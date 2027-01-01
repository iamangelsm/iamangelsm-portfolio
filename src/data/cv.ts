// Single source for both views. Facts come from the CV; do not add anything it does not say.
export type Lang = 'en' | 'es';
export type View = 'simple' | 'extended';

export const sectionIds = ['experience', 'projects', 'skills', 'education'] as const;
export type SectionId = (typeof sectionIds)[number];

// Extended is the default view: a section is its own page there and an anchor in the simple one.
export const pagePath = (lang: Lang, view: View, section?: SectionId) =>
  (lang === 'es' ? '/es/' : '/') +
  (view === 'extended' ? (section ? `${section}/` : '') : `simple/${section ? `#${section}` : ''}`);

// Add real certifications here; `url` is optional.
export const certifications: { name: string; issuer: string; year: number; url?: string }[] = [];

// Screenshot in public/previews/ (1280x800, grayscale), shown only in the extended view.
type Preview = { src: string; alt: string };
type Project = { name: string; what: string; stack: string; url?: string; preview?: Preview };

export function getCv(lang: Lang) {
  // Every visible text is a pair: English first, Spanish second.
  const t = (en: string, es: string) => (lang === 'en' ? en : es);

  const senior = t('Senior Full Stack Developer', 'Desarrollador Full Stack Senior');
  const fullStack = t('Full Stack Developer', 'Desarrollador Full Stack');

  // Bullets that a work project already says live in `projects`, not here.
  const jobs = [
    { company: 'Contpaqi', role: t('Senior Full Stack Developer, Contractor', 'Desarrollador Full Stack Senior, por Contrato'), when: t('Nov 2025 to present', 'Nov 2025 a la fecha'),
      details: [
        t('Design, develop and maintain scalable full stack applications with Node.js, React, Vue, NestJS, TypeScript, GraphQL, MongoDB, PostgreSQL, Azure and microservices.',
          'Diseño, desarrollo y mantengo aplicaciones full stack escalables con Node.js, React, Vue, NestJS, TypeScript, GraphQL, MongoDB, PostgreSQL, Azure y microservicios.'),
        t('Build backend services and APIs, as well as responsive, maintainable frontends with React and Vue.',
          'Construyo servicios backend y APIs, así como frontends responsivos y mantenibles con React y Vue.'),
        t('Contribute to the design and implementation of scalable microservice architectures, cloud solutions and serverless applications on Azure.',
          'Participo en el diseño e implementación de arquitecturas de microservicios escalables, soluciones en la nube y aplicaciones serverless en Azure.'),
        t('Apply clean architecture, SOLID principles and design patterns, with a focus on code quality, testing and maintainable development workflows.',
          'Aplico arquitectura limpia, principios SOLID y patrones de diseño, cuidando la calidad del código, las pruebas y flujos de trabajo mantenibles.'),
        t('Collaborate with cross-functional teams and stakeholders to turn business requirements into reliable, scalable technical solutions.',
          'Colaboro con equipos multidisciplinarios y partes interesadas para convertir requisitos de negocio en soluciones técnicas confiables y escalables.'),
        t('Mentor other developers in full stack development, architecture, cloud deployment and modern tools, including AI-assisted development.',
          'Brindo apoyo y mentoría a otros desarrolladores en desarrollo full stack, arquitectura, despliegue en la nube y herramientas modernas, incluido el desarrollo asistido con IA.'),
      ] },
    { company: 'EATO', role: t('Technical Lead', 'Líder Técnico'), when: t('Jun to Oct 2025', 'Jun a oct 2025'),
      details: [
        t('Led the development team to improve delivery speed, scalability and code quality with Node.js, React, NestJS, TypeScript, GraphQL, MongoDB, PostgreSQL, AWS, Lambda and microservices.',
          'Lideré al equipo de desarrollo para mejorar la velocidad de entrega, la escalabilidad y la calidad del código, con Node.js, React, NestJS, TypeScript, GraphQL, MongoDB, PostgreSQL, AWS, Lambda y microservicios.'),
        t('Mentored developers in clean architecture, cloud deployment, AI tool integration and full stack development.',
          'Fui mentor de desarrolladores en arquitectura limpia, despliegue en la nube, integración de herramientas de IA y desarrollo full stack.'),
        t('Partnered closely with stakeholders to align technical solutions with business goals.',
          'Colaboré de cerca con las partes interesadas para alinear las soluciones técnicas con los objetivos del negocio.'),
      ] },
    { company: 'Everst', role: senior, when: t('Feb 2022 to Mar 2025', 'Feb 2022 a mar 2025'),
      details: [
        t('Guided a small team through a leadership transition: explained the project logic, mentored teammates and improved task assignment.',
          'Guié a un equipo pequeño durante un cambio de liderazgo: expliqué la lógica del proyecto, orienté a mis compañeros y mejoré la asignación de tareas.'),
        t('Built an incident dashboard with Vue and Vuex that handles real-time events over WebSockets.',
          'Construí un tablero de incidencias con Vue y Vuex que recibe eventos en tiempo real mediante WebSockets.'),
        t('Implemented payment methods with Stripe, along with pricing strategies such as discounts, coupons and promotions.',
          'Implementé métodos de pago con Stripe y estrategias como descuentos, cupones y promociones.'),
      ] },
    { company: 'Solemti', role: fullStack, when: t('Nov 2020 to Feb 2022', 'Nov 2020 a feb 2022'),
      details: [
        t('Built full stack web applications and complex services for the Coppel team.',
          'Desarrollé aplicaciones web full stack y servicios complejos para el equipo de Coppel.'),
      ] },
    { company: 'Runasys', role: fullStack, when: t('Aug 2019 to Jan 2021', 'Ago 2019 a ene 2021'),
      details: [
        t('Built a web app for a client with three game centers to manage users, tournaments between players and a shopping cart that uses an internal points currency. React, Styled Components, Redux, TypeScript, Node.js, MongoDB, PostgreSQL and Git.',
          'Desarrollé una aplicación web para un cliente con tres centros de juegos, para administrar usuarios, torneos entre ellos y un carrito de compras con una moneda interna de puntos. React, Styled Components, Redux, TypeScript, Node.js, MongoDB, PostgreSQL y Git.'),
        t('Built web apps for clients with several gyms to manage memberships and daily check-ins, and to notify users of daily incidents. React, Styled Components, Redux, TypeScript, Node.js, MongoDB and Git.',
          'Desarrollé aplicaciones web para clientes con varios gimnasios, para administrar suscripciones y accesos diarios, y avisar a los usuarios sobre las incidencias del día. React, Styled Components, Redux, TypeScript, Node.js, MongoDB y Git.'),
        t('Introduced the Scrum agile methodology to the team.', 'Introduje la metodología ágil Scrum en el equipo.'),
      ] },
    { company: 'Nomadas', role: `${fullStack}, Freelance`, when: t('8 months', '8 meses'),
      details: [
        t('Worked on a business dashboard to stamp and manage invoices for a group of companies, building new features and maintaining existing backend functionality.',
          'Participé en un tablero empresarial para timbrar y administrar las facturas de un grupo de empresas: desarrollé funciones nuevas y di mantenimiento a las existentes en el backend.'),
        t('Built the backend with Go, GraphQL, Node.js, TypeScript, NestJS, MongoDB and Git.',
          'Desarrollé el backend con Go, GraphQL, Node.js, TypeScript, NestJS, MongoDB y Git.'),
      ] },
  ];

  // Work projects, shown inside the job whose `company` matches `via`.
  const projects: (Project & { via: string })[] = [
    { name: 'GS1', via: 'Everst', what: t('Built the serverless microservices infrastructure with AWS SAM.', 'Construí la infraestructura de microservicios serverless con AWS SAM.'),
      stack: 'TypeScript, AWS SAM, API Gateway, DynamoDB, EventBridge, CloudWatch, WebSockets, Docker' },
    { name: 'Alertandote', via: 'Everst', what: t('Redesigned the user and admin panels, and built the microservices for new admin panel features.', 'Rediseñé los paneles de usuario y de administración, y construí los microservicios de las nuevas funciones del panel de administración.'),
      stack: 'Next.js, Redux, NestJS, MongoDB, Lambda, S3, SQS, SNS, TypeScript, Styled Components, Serverless, Docker' },
    { name: 'Monopolio', via: 'Everst', what: t('Developed and maintained the web app’s microservices.', 'Desarrollé y di mantenimiento a los microservicios de la aplicación web.'),
      stack: 'Node.js, TypeScript, PostgreSQL, Lambda, SQS, SNS, Docker, Serverless' },
    { name: 'Coppel', via: 'Solemti', what: t('Built an enterprise dashboard to manage a large user base and its money transactions.', 'Desarrollé un tablero empresarial para administrar un gran número de usuarios y sus transacciones de dinero.'),
      stack: 'React, Next.js, Redux, Node.js, Python, PostgreSQL, MongoDB, TypeScript, Styled Components, Pytest, SonarQube, Git' },
  ];

  // Personal projects: add entries here, e.g.
  // { name: 'Name', what: t('What it does.', 'Qué hace.'), stack: 'React, Node.js', url: 'https://...' }
  const personalProjects: Project[] = [
    { name: 'Inmovia', url: 'https://inmovia.io/',
      preview: { src: '/previews/inmovia.webp', alt: t('Screenshot of the Inmovia home page: sign-up form and product features', 'Captura de la página de inicio de Inmovia: formulario de registro y funciones del producto') },
      what: t('Real estate platform that manages properties, handles WhatsApp messages with Claude-generated replies to customers, and schedules visits that the owner approves over WhatsApp. Built as a TypeScript monorepo of serverless microservices with a React web app.',
        'Plataforma inmobiliaria que administra propiedades, atiende a clientes por WhatsApp con respuestas generadas con Claude y agenda visitas que el propietario aprueba por ese mismo medio. Es un monorepo TypeScript de microservicios serverless con una aplicación web en React.'),
      stack: 'TypeScript, Node.js, NestJS, React, Vite, Tailwind, PostgreSQL, TypeORM, Redis, Zod, AWS Lambda, API Gateway, SQS, S3, Cognito, Textract, Amazon Bedrock, Claude, Pulumi, Docker, Turborepo, pnpm, Vitest, WhatsApp' },
  ];

  const titles: Record<SectionId, string> = {
    experience: t('Experience', 'Experiencia'),
    projects: t('Personal Projects', 'Proyectos Personales'),
    skills: t('Skills', 'Habilidades'),
    education: t('Education', 'Educación'),
  };

  const skills = {
    Backend: 'Node.js, TypeScript, NestJS, Express, Python, FastAPI, Go, GraphQL, WebSockets',
    Frontend: 'React, Next.js, Vue, Redux, Vuex, Tailwind, Styled Components, Webpack, Figma',
    [t('Cloud and Messaging', 'Nube y Mensajería')]: 'AWS, AWS SAM, Serverless, Azure, Docker, Pulumi, RabbitMQ, Stripe',
    [t('Data', 'Datos')]: 'PostgreSQL, MongoDB, DynamoDB, Prisma, Sequelize',
    [t('AI Development', 'Desarrollo con IA')]: t('Claude, Claude Code, Amazon Bedrock, AI Agents, Agent Skills, AI-Assisted Development', 'Claude, Claude Code, Amazon Bedrock, Agentes de IA, Agent Skills, Desarrollo Asistido con IA'),
  };

  const extraSkills = { [t('Testing and Tools', 'Pruebas y Herramientas')]: 'Git, GitHub Actions, Playwright, Pytest, SonarQube' };

  const softSkills = [
    t('Team player', 'Trabajo en equipo'), t('Fast learner', 'Aprendizaje rápido'), t('Pragmatic thinking', 'Pensamiento pragmático'),
    t('Problem solving', 'Resolución de problemas'), t('Adaptability', 'Adaptabilidad'),
  ];

  return { t, jobs, projects, personalProjects, titles, skills, extraSkills, softSkills };
}
