// All portfolio text lives here. Edit this file to update the site.
export const profile = {
  name: 'Reethu Shetty',
  email: 'shettyreethu30@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  linkedin: 'https://linkedin.com/in/reethu-shetty-59a24030a',
  github: 'https://github.com/Reethu-Shetty',
  resume: './Reethu_Shetty_Resume.pdf',
}

export const roles = ['Technology Enthusiast', 'Python Developer', 'AI Explorer']

export const skills = [
  { group: 'Programming', icon: 'code', items: ['Python', 'SQL'] },
  { group: 'AI and Machine Learning', icon: 'spark', items: ['Scikit-learn', 'TensorFlow', 'LangGraph', 'Claude API'] },
  { group: 'Data and Analytics', icon: 'chart', items: ['Pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Tableau', 'Excel'] },
  { group: 'Databases', icon: 'database', items: ['MySQL', 'MongoDB', 'DuckDB'] },
  { group: 'Development and Tools', icon: 'tool', items: ['GitHub', 'VS Code', 'Jupyter Notebook'] },
] as const

export const experience = [
  {
    company: 'Markitals', role: 'Digital Marketing Executive Intern', period: 'August 2026 – November 2026',
    points: ['Supported market research and digital marketing initiatives.', 'Assisted with reviewing campaign reports.', 'Organized performance information and lead indicators.', 'Contributed to campaign research and reporting.'],
  },
  {
    company: 'Megatron Solutions Pvt. Ltd.', role: 'Software Testing & Development Intern', period: 'January 2026 – May 2026',
    points: ['Supported testing and development activities.', 'Worked with inventory control software.', 'Checked application functionality.', 'Documented observations and supported issue investigation.'],
  },
]

export interface Project {
  slug: string
  title: string
  summary: string
  overview: string
  tech: string[]
  features: string[]
  /** Paste the repository URL here. Empty shows a "coming soon" label. */
  repo: string
  /** Put an image in public/projects/ and set e.g. './projects/agent.png'. */
  screenshot: string
  art: 'agent' | 'sales' | 'health'
}

export const projects: Project[] = [
  {
    slug: 'ai-data-analyst-agent', art: 'agent', repo: '', screenshot: '',
    title: 'Autonomous AI Data Analyst Agent',
    summary: 'An agent-based app that takes CSV or Excel data and answers analytical questions asked in plain language.',
    overview: 'Users upload a dataset and ask questions in natural language. An agent-based workflow profiles and validates the data, applies cleaning only after human approval, and produces interactive charts and a PDF report.',
    tech: ['Python', 'LangGraph', 'Claude API', 'Streamlit', 'Pandas', 'DuckDB'],
    features: ['CSV and Excel dataset uploading', 'Natural-language analytical questions', 'Dataset profiling and validation', 'Human-approved data cleaning', 'Interactive charts', 'PDF report generation', 'Agent-based analytical workflow'],
  },
  {
    slug: 'sales-customer-analytics', art: 'sales', repo: '', screenshot: '',
    title: 'Sales & Customer Analytics Dashboard',
    summary: 'Interactive dashboards exploring sales trends, customer segments, product profitability and regions.',
    overview: 'A dashboard project that brings together sales, customer, product and regional views so they can be explored interactively.',
    tech: ['Python', 'SQL', 'Power BI', 'Excel'],
    features: ['Sales trend analysis', 'Customer segmentation', 'Product profitability analysis', 'Regional performance analysis', 'Interactive dashboards'],
  },
  {
    slug: 'readmission-risk-prediction', art: 'health', repo: '', screenshot: '',
    title: 'Healthcare Readmission Risk Prediction',
    summary: 'A machine learning workflow for predicting 30-day hospital readmission risk.',
    overview: 'This project covers 30-day hospital readmission risk prediction: a machine learning workflow, a comparison of classification models, and visualization of patient and readmission trends.',
    tech: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI'],
    features: ['30-day hospital readmission risk prediction', 'Machine learning workflow', 'Classification model comparison', 'Patient and readmission trend visualization'],
  },
]

export const education = [
  { title: 'B.E. Information Science & Engineering', place: 'CMR Institute of Technology, Bengaluru', year: '2026', score: 'CGPA 9.13/10' },
  { title: 'Class XII – Science', place: 'R.N.S. PU College, Kundapura', year: '2022', score: '90%' },
  { title: 'Class X', place: 'Vishwa Vinayaka CBSE School, Thekkatte', year: '2020', score: '86.2%' },
]

export const certifications = [
  { title: 'Artificial Intelligence with Python', by: 'Infosys Springboard' },
  { title: 'DevOps – More than Just Dev & Ops', by: '' },
  { title: 'Maturing DevOps Practice in the Enterprise', by: '' },
  { title: 'Java for Beginners', by: '' },
  { title: 'AWS courses', by: 'Rinex, in association with E-Cell, IIT Bhubaneswar' },
  { title: 'Intel AI for All', by: 'Intel' },
]

export const activities = [
  { title: 'Seminar presenter', text: 'Presented a seminar on creating AWS Lambda functions.' },
  { title: 'Iris Photography Club', text: 'Member of the club.' },
  { title: 'Organising Committee', text: 'Committee member at CMRIT.' },
]
