export type ProfileTab =
  | "overview"
  | "experience"
  | "expertise"
  | "education"
  | "contact";
export type ExperienceTopic =
  | "Cloud"
  | "Reliability"
  | "Security"
  | "Data & AI"
  | "Software";

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  kind: "Professional" | "Internship";
  topics: ExperienceTopic[];
  summary: string;
  highlights: string[];
  fr: { role: string; period: string; summary: string; highlights: string[] };
}

export const experiences: Experience[] = [
  {
    id: "bnp",
    company: "BNP Paribas",
    role: "DevOps / SRE — Infrastructure & Orchestration Expert",
    period: "Aug 2024 – Present",
    kind: "Professional",
    topics: ["Cloud", "Reliability", "Security", "Data & AI"],
    summary:
      "Operating multicloud orchestration and production platforms across IBM Cloud, AWS and Azure.",
    highlights: [
      "Manage multicloud orchestrators across IBM Cloud, AWS and Azure.",
      "Design and implement scalable, highly available Kubernetes clusters.",
      "Develop and maintain CI/CD pipelines for microservices.",
      "Implement infrastructure as code with Terraform and Ansible.",
      "Build and maintain Apache Airflow DAGs for scheduled and event-driven data and infrastructure workflows.",
      "Automate ServiceNow incident creation, enrichment and resolution to reduce manual work and speed up response.",
      "Lead N3/L3 production troubleshooting across Go, Java, Python and Node.js microservices, including root-cause analysis and remediation.",
      "Define SLIs and SLOs, monitor SLAs and write incident-resolution runbooks.",
      "Develop in-house tooling that sends context-aware security notifications to the relevant teams.",
      "Build security pipelines with SAST, DAST, code-quality gates and end-to-end tests.",
      "Optimize container resource allocation and performance.",
      "Establish and enforce cloud security practices.",
      "Design monitoring and alerting with Dynatrace, Prometheus, VictoriaMetrics and Grafana.",
      "Automate routine operations and incident-response procedures.",
      "Plan cloud capacity and optimize costs.",
      "Implement and manage service mesh solutions.",
      "Develop custom Kubernetes operators for business needs.",
      "Lead the adoption of GitOps for infrastructure management.",
      "Manage secrets with HashiCorp Vault.",
      "Tune database performance and implement replication strategies.",
      "Conduct security audits and vulnerability assessments.",
      "Mentor junior team members in DevOps and SRE practices.",
      "Work with development teams to improve application performance and reliability.",
      "Apply chaos engineering to improve system resilience.",
      "Manage and optimize CI/CD artifact repositories.",
      "Maintain documentation for systems and operational processes.",
      "Implement machine-learning workflows for predictive analytics and anomaly detection on system metrics.",
      "Use AI-driven incident prediction to reduce downtime and improve reliability."
    ],
    fr: {
      role: "Ingénieur DevOps / SRE — expert infrastructure et orchestration",
      period: "Août 2024 – Aujourd’hui",
      summary:
        "Exploitation de plateformes de production et d’orchestrateurs multicloud sur IBM Cloud, AWS et Azure.",
      highlights: [
        "Gestion d’orchestrateurs multicloud sur IBM Cloud, AWS et Azure.",
        "Conception et déploiement de clusters Kubernetes évolutifs et hautement disponibles.",
        "Développement et maintenance de pipelines CI/CD pour des microservices.",
        "Déploiement de l’infrastructure en tant que code avec Terraform et Ansible.",
        "Création et maintenance de DAG Apache Airflow pour des traitements de données et d’infrastructure planifiés ou déclenchés par événement.",
        "Automatisation de la création, de l’enrichissement et de la résolution des incidents dans ServiceNow pour réduire les tâches manuelles et accélérer la réponse.",
        "Pilotage du diagnostic N3 des incidents de production sur des microservices Go, Java, Python et Node.js, avec analyse des causes et correction.",
        "Définition des SLI et SLO, suivi des SLA et rédaction de procédures de résolution des incidents.",
        "Développement d’un outil interne envoyant des alertes contextualisées aux équipes concernées selon le contexte de sécurité.",
        "Création de pipelines de sécurité intégrant SAST, DAST, contrôles de qualité du code et tests de bout en bout.",
        "Optimisation des ressources et des performances des conteneurs.",
        "Définition et application des bonnes pratiques de sécurité dans le cloud.",
        "Conception de la supervision et de l’alerting avec Dynatrace, Prometheus, VictoriaMetrics et Grafana.",
        "Automatisation des opérations récurrentes et des procédures de réponse aux incidents.",
        "Planification de la capacité et optimisation des coûts des ressources cloud.",
        "Déploiement et administration de solutions de service mesh.",
        "Développement d’opérateurs Kubernetes adaptés aux besoins métier.",
        "Pilotage de l’adoption de GitOps pour la gestion de l’infrastructure.",
        "Gestion des secrets avec HashiCorp Vault.",
        "Optimisation des performances des bases de données et mise en place de stratégies de réplication.",
        "Réalisation d’audits de sécurité et d’analyses de vulnérabilités.",
        "Accompagnement de profils juniors sur les pratiques DevOps et SRE.",
        "Collaboration avec les équipes de développement pour améliorer les performances et la fiabilité des applications.",
        "Application du chaos engineering pour renforcer la résilience des systèmes.",
        "Gestion et optimisation des dépôts d’artefacts CI/CD.",
        "Rédaction et maintenance de la documentation des systèmes et procédures.",
        "Mise en place de traitements de machine learning pour l’analyse prédictive et la détection d’anomalies dans les métriques.",
        "Utilisation de modèles d’IA pour anticiper les incidents, réduire les interruptions et améliorer la fiabilité."
      ]
    }
  },
  {
    id: "stellantis",
    company: "Coral-io / Stellantis",
    role: "Cloud / DevSecOps Architect",
    period: "Sep 2023 – Aug 2024",
    kind: "Professional",
    topics: ["Cloud", "Security"],
    summary: "Led large-scale migration from on-premises data centers to AWS and Azure.",
    highlights: [
      "Lead the migration of thousands of projects from on-premises data centers to AWS and Azure.",
      "Plan cloud migrations with cross-functional teams and establish landing zones.",
      "Assess risks and compliance with AWS Inspector and Azure Security Center.",
      "Design cloud infrastructure with HCP Terraform, AWS CloudFormation and Azure Resource Manager.",
      "Train teams in cloud technologies and DevSecOps practices to support CI/CD adoption.",
      "Keep stakeholders informed through status dashboards and reports.",
      "Build and maintain secure CI/CD pipelines across cloud accounts and environments.",
      "Integrate security tools and automate infrastructure-as-code documentation.",
      "Manage AWS services including EC2, ELB, RDS, ECS, ECR, Lambda, Route 53, S3, CloudWatch, CloudTrail, IAM, KMS and AWS Shield.",
      "Administer Azure Resource Groups, Key Vault, Disk Encryption Sets, Network Security Groups, Azure Functions and AKS.",
      "Write detailed runbooks for each stage of the cloud migration.",
      "Implement disaster recovery with Azure Site Recovery and AWS Backup.",
      "Optimize cloud costs and benchmark performance regularly.",
      "Audit data-security compliance with AWS Audit Manager and Azure Policy.",
      "Implement AWS multi-account and Azure multi-tenant strategies for security and resource management.",
      "Manage Azure SQL Database, Cosmos DB, Azure Blob Storage and Azure File Storage.",
      "Build Power BI and AWS QuickSight dashboards to track migration performance and security."
    ],
    fr: {
      role: "Architecte cloud / DevSecOps",
      period: "Sept. 2023 – Août 2024",
      summary:
        "Pilotage de migrations à grande échelle de centres de données internes vers AWS et Azure.",
      highlights: [
        "Pilotage de la migration de milliers de projets depuis des centres de données internes vers AWS et Azure.",
        "Planification des migrations avec des équipes pluridisciplinaires et mise en place de landing zones.",
        "Évaluation des risques et de la conformité avec AWS Inspector et Azure Security Center.",
        "Conception d’infrastructures cloud avec HCP Terraform, AWS CloudFormation et Azure Resource Manager.",
        "Formation des équipes aux technologies cloud et aux pratiques DevSecOps pour favoriser l’adoption de la CI/CD.",
        "Communication de l’avancement aux parties prenantes à l’aide de tableaux de bord et de rapports.",
        "Création et maintenance de pipelines CI/CD sécurisés dans plusieurs comptes et environnements cloud.",
        "Intégration d’outils de sécurité et automatisation de la documentation de l’infrastructure en tant que code.",
        "Administration des services AWS EC2, ELB, RDS, ECS, ECR, Lambda, Route 53, S3, CloudWatch, CloudTrail, IAM, KMS et AWS Shield.",
        "Administration d’Azure Resource Groups, Key Vault, Disk Encryption Sets, Network Security Groups, Azure Functions et AKS.",
        "Rédaction de procédures détaillées pour chaque étape de la migration cloud.",
        "Mise en place de plans de reprise d’activité avec Azure Site Recovery et AWS Backup.",
        "Optimisation régulière des coûts et évaluation des performances des ressources cloud.",
        "Audit de la conformité des données avec AWS Audit Manager et Azure Policy.",
        "Mise en place de stratégies multicomptes sur AWS et multilocataires sur Azure pour renforcer la sécurité et la gestion des ressources.",
        "Administration d’Azure SQL Database, Cosmos DB, Azure Blob Storage et Azure File Storage.",
        "Création de tableaux de bord Power BI et AWS QuickSight pour suivre les performances et la sécurité des migrations."
      ]
    }
  },
  {
    id: "icade",
    company: "Coral-io / Icade",
    role: "DevOps / SRE Consultant",
    period: "Aug 2022 – Aug 2023",
    kind: "Professional",
    topics: ["Cloud", "Reliability", "Security"],
    summary:
      "Modernized application delivery and operations, including a move from vSphere to Kubernetes.",
    highlights: [
      "Design, build and manage CI/CD systems with GitLab CI and Jenkins for regular deployments.",
      "Containerize FastAPI, Django, Flask, Laravel and Symfony web projects.",
      "Migrate workloads from vSphere to Kubernetes clusters on LXD hypervisors.",
      "Implement monitoring and logging with Grafana, Prometheus, VictoriaMetrics, Zabbix, Loki and Promtail.",
      "Manage and optimize Redis, PostgreSQL, Elasticsearch and MariaDB.",
      "Manage secrets with HashiCorp Vault and External Secrets.",
      "Configure distributed storage with Rook Ceph, GlusterFS, Longhorn and OpenEBS.",
      "Write automation scripts in Python, Bash and Go.",
      "Analyze data and automate reporting with Python and Jupyter Notebooks."
    ],
    fr: {
      role: "Consultant DevOps / SRE",
      period: "Août 2022 – Août 2023",
      summary:
        "Modernisation des déploiements et de l’exploitation, avec migration de vSphere vers Kubernetes.",
      highlights: [
        "Conception et administration de chaînes CI/CD avec GitLab CI et Jenkins pour assurer des déploiements réguliers.",
        "Conteneurisation de projets web FastAPI, Django, Flask, Laravel et Symfony.",
        "Migration de charges de travail depuis vSphere vers des clusters Kubernetes sur des hyperviseurs LXD.",
        "Mise en place de la supervision et de la journalisation avec Grafana, Prometheus, VictoriaMetrics, Zabbix, Loki et Promtail.",
        "Administration et optimisation de Redis, PostgreSQL, Elasticsearch et MariaDB.",
        "Gestion des secrets avec HashiCorp Vault et External Secrets.",
        "Configuration du stockage distribué avec Rook Ceph, GlusterFS, Longhorn et OpenEBS.",
        "Développement de scripts d’automatisation en Python, Bash et Go.",
        "Analyse de données et automatisation de rapports avec Python et Jupyter Notebooks."
      ]
    }
  },
  {
    id: "avito",
    company: "Avito.ma / Frontier Digital Ventures",
    role: "DevOps / Cloud Engineer",
    period: "Sep 2021 – Aug 2022",
    kind: "Professional",
    topics: ["Cloud", "Reliability", "Data & AI"],
    summary:
      "Operated AWS infrastructure and EKS while building data and machine-learning workflows.",
    highlights: [
      "Manage AWS infrastructure with Terraform and CloudFormation.",
      "Automate server configuration with Ansible.",
      "Deploy and operate large-scale applications on Kubernetes and Amazon EKS.",
      "Optimize AWS RDS, DynamoDB and Elasticsearch databases.",
      "Manage secrets with AWS Secrets Manager and HashiCorp Vault.",
      "Set up monitoring with CloudWatch, Grafana and Prometheus.",
      "Write automation scripts in Python and Bash.",
      "Create Kubernetes operators for Traefik IngressRoute and PrometheusRules.",
      "Implement Apache Kafka for real-time data streams.",
      "Apply machine learning to detect anomalies in logs.",
      "Develop and deploy image-recognition solutions.",
      "Implement object detection with YOLO and SSD models.",
      "Build recommendation engines to personalize the user experience.",
      "Create real-time analytics dashboards for marketplace insights.",
      "Use NLP and machine learning to improve search relevance and item categorization."
    ],
    fr: {
      role: "Ingénieur DevOps / Cloud",
      period: "Sept. 2021 – Août 2022",
      summary:
        "Exploitation d’infrastructures AWS et EKS, avec réalisation de projets de données et d’apprentissage automatique.",
      highlights: [
        "Gestion de l’infrastructure AWS avec Terraform et CloudFormation.",
        "Automatisation de la configuration des serveurs avec Ansible.",
        "Déploiement et exploitation d’applications à grande échelle sur Kubernetes et Amazon EKS.",
        "Optimisation des bases de données AWS RDS, DynamoDB et Elasticsearch.",
        "Gestion des secrets avec AWS Secrets Manager et HashiCorp Vault.",
        "Mise en place de la supervision avec CloudWatch, Grafana et Prometheus.",
        "Développement de scripts d’automatisation en Python et Bash.",
        "Création d’opérateurs Kubernetes pour Traefik IngressRoute et PrometheusRules.",
        "Mise en œuvre d’Apache Kafka pour le traitement de flux de données en temps réel.",
        "Utilisation du machine learning pour détecter les anomalies dans les journaux.",
        "Développement et déploiement de solutions de reconnaissance d’images.",
        "Mise en place de la détection d’objets avec des modèles YOLO et SSD.",
        "Création de moteurs de recommandation pour personnaliser l’expérience utilisateur.",
        "Création de tableaux de bord analytiques en temps réel pour la place de marché.",
        "Utilisation du traitement automatique des langues et du machine learning pour améliorer la recherche et la catégorisation."
      ]
    }
  },
  {
    id: "dxc",
    company: "DXC Technology",
    role: "BI / Big Data Engineer",
    period: "Feb 2021 – Jun 2021",
    kind: "Internship",
    topics: ["Reliability", "Data & AI"],
    summary: "Implemented an IT monitoring and reporting business-intelligence solution.",
    highlights: [
      "Implement an IT monitoring and reporting business-intelligence solution.",
      "Worked with Zabbix, VMware ESXi, Kubernetes, Helm, Docker, Grafana, Elasticsearch, Fluent Bit and Kibana."
    ],
    fr: {
      role: "Ingénieur BI / Big Data",
      period: "Fév. 2021 – Juin 2021",
      summary:
        "Réalisation d’une solution de supervision et de reporting décisionnel pour l’informatique.",
      highlights: [
        "Réalisation d’une solution décisionnelle de supervision et de reporting informatique.",
        "Utilisation de Zabbix, VMware ESXi, Kubernetes, Helm, Docker, Grafana, Elasticsearch, Fluent Bit et Kibana."
      ]
    }
  },
  {
    id: "enset",
    company: "ENSET Mohammedia",
    role: "AI Software Developer",
    period: "Oct 2020 – Dec 2020",
    kind: "Internship",
    topics: ["Data & AI", "Software"],
    summary: "Built an AI chatbot with a Python backend and a mobile interface.",
    highlights: [
      "Develop an AI chatbot with Python, Flask and TensorFlow on the backend.",
      "Deploy on Heroku and build the mobile app with React Native."
    ],
    fr: {
      role: "Développeur logiciel IA",
      period: "Oct. 2020 – Déc. 2020",
      summary: "Développement d’un chatbot IA avec backend Python et application mobile.",
      highlights: [
        "Développement d’un chatbot IA avec Python, Flask et TensorFlow côté serveur.",
        "Déploiement sur Heroku et développement de l’application mobile avec React Native."
      ]
    }
  },
  {
    id: "abboud",
    company: "Abboud Foodstuff Trading",
    role: "Full Stack Engineer",
    period: "Jul 2020 – Aug 2020",
    kind: "Internship",
    topics: ["Software"],
    summary: "Designed and developed a web-based stock management application.",
    highlights: [
      "Design and develop a web application for stock management.",
      "Build the NestJS backend and React frontend, with UI/UX designs in Figma."
    ],
    fr: {
      role: "Ingénieur full stack",
      period: "Juil. 2020 – Août 2020",
      summary: "Conception et développement d’une application web de gestion des stocks.",
      highlights: [
        "Conception et développement d’une application web de gestion des stocks.",
        "Développement du backend avec NestJS et de l’interface avec React ; conception UI/UX sur Figma."
      ]
    }
  },
  {
    id: "barid",
    company: "Barid-Al-Maghrib",
    role: "Project Team Manager",
    period: "Jul 2019 – Aug 2019",
    kind: "Internship",
    topics: ["Software"],
    summary: "Led a three-developer team and built internal furniture-management tools.",
    highlights: [
      "Develop a furniture-management web application with Python and Flask.",
      "Lead a team of three developers on a PHP web project."
    ],
    fr: {
      role: "Chef d’équipe projet",
      period: "Juil. 2019 – Août 2019",
      summary:
        "Encadrement de trois développeurs pour des outils internes de gestion du mobilier.",
      highlights: [
        "Développement d’une application web de gestion du mobilier avec Python et Flask.",
        "Encadrement d’une équipe de trois développeurs sur un projet web en PHP."
      ]
    }
  }
];

export const expertise = [
  {
    title: "Cloud platforms",
    titleFr: "Plateformes cloud",
    description: "Multicloud and on-premises environments I design and operate.",
    descriptionFr: "Environnements multicloud et on-premise conçus et exploités.",
    skills: ["AWS", "Azure", "GCP", "IBM Cloud", "DigitalOcean", "On-premises"]
  },
  {
    title: "Compute & virtualization",
    titleFr: "Calcul et virtualisation",
    description: "Cloud compute, serverless, Linux systems and hypervisors.",
    descriptionFr: "Calcul cloud, serverless, systèmes Linux et hyperviseurs.",
    skills: [
      "EC2",
      "GCP Compute Engine",
      "Lambda",
      "Azure Functions",
      "Linux",
      "VMware ESXi",
      "vSphere",
      "LXD",
      "Vagrant"
    ]
  },
  {
    title: "Containers & orchestration",
    titleFr: "Conteneurs et orchestration",
    description: "Building and running resilient application platforms.",
    descriptionFr: "Conception et exploitation de plateformes applicatives résilientes.",
    skills: [
      "Kubernetes",
      "EKS",
      "AKS",
      "GKE",
      "k3s",
      "Kubernetes Operators",
      "Helm",
      "Docker",
      "Podman",
      "containerd",
      "Docker Swarm",
      "ECS",
      "Docker Hub",
      "GitLab Container Registry",
      "AWS ECR",
      "Azure Container Registry"
    ]
  },
  {
    title: "Networking",
    titleFr: "Réseau",
    description: "Protocols, traffic management and cloud network design.",
    descriptionFr: "Protocoles, gestion du trafic et architecture réseau cloud.",
    skills: [
      "TCP/IP",
      "UDP",
      "HTTP / HTTPS",
      "TLS",
      "DNS",
      "SSH",
      "ELB",
      "Traefik",
      "Service Mesh",
      "Route 53",
      "AWS VPC",
      "Azure VNet",
      "Azure Network Security Groups",
      "VPN",
      "PHPIPAM"
    ]
  },
  {
    title: "IaC & automation",
    titleFr: "IaC et automatisation",
    description: "Reproducible cloud and system configuration.",
    descriptionFr: "Configuration reproductible du cloud et des systèmes.",
    skills: [
      "Terraform",
      "HCP Terraform",
      "Terraform providers",
      "Ansible",
      "AWX",
      "AWS CloudFormation",
      "Azure ARM",
      "tfsec",
      "TFLint",
      "terraform-docs",
      "pre-commit"
    ]
  },
  {
    title: "CI/CD & GitOps",
    titleFr: "CI/CD et GitOps",
    description: "Automated build, release and artifact workflows.",
    descriptionFr: "Automatisation des builds, des livraisons et des artefacts.",
    skills: [
      "GitLab CI/CD",
      "Jenkins",
      "GitHub Actions",
      "Azure DevOps",
      "Travis CI",
      "TeamCity",
      "AWS CodePipeline",
      "AWS CodeCommit",
      "CodeBuild",
      "CodeDeploy",
      "Argo CD",
      "FluxCD",
      "Spinnaker",
      "Octopus Deploy",
      "Nexus",
      "JFrog"
    ]
  },
  {
    title: "Observability",
    titleFr: "Observabilité",
    description: "Metrics, logs, tracing, dashboards and alerting.",
    descriptionFr: "Métriques, logs, traçage, tableaux de bord et alerting.",
    skills: [
      "Prometheus",
      "VictoriaMetrics",
      "Mimir",
      "Zabbix",
      "Blackbox Exporter",
      "CloudWatch",
      "Azure Monitor",
      "ELK",
      "Loki",
      "Fluent Bit",
      "Promtail",
      "OpenTelemetry",
      "Tempo",
      "Alloy",
      "Grafana",
      "Alertmanager",
      "Dynatrace"
    ]
  },
  {
    title: "Reliability & incident management",
    titleFr: "Fiabilité et gestion des incidents",
    description: "Service levels, incident response and resilience practices.",
    descriptionFr:
      "Niveaux de service, réponse aux incidents et pratiques de résilience.",
    skills: [
      "SLI / SLO",
      "Runbooks",
      "N3 / L3",
      "Root-cause analysis",
      "Capacity planning",
      "Chaos engineering",
      "ServiceNow",
      "Opsgenie"
    ]
  },
  {
    title: "Cloud migration & DR",
    titleFr: "Migration cloud et PRA",
    description: "Moving workloads to the cloud and recovering them after a disaster.",
    descriptionFr: "Migration des workloads vers le cloud et reprise après sinistre.",
    skills: [
      "Landing zones",
      "Multi-account (AWS)",
      "Multi-tenant (Azure)",
      "Azure Resource Groups",
      "AWS Application Migration Service",
      "AWS DMS",
      "Azure Site Recovery",
      "AWS Backup"
    ]
  },
  {
    title: "Security & compliance",
    titleFr: "Sécurité et conformité",
    description:
      "Secrets, identity, scanning and cloud posture, from code to operations.",
    descriptionFr:
      "Secrets, identité, analyse et posture cloud, du code à l’exploitation.",
    skills: [
      "HashiCorp Vault",
      "External Secrets",
      "AWS Secrets Manager",
      "KMS",
      "Azure Key Vault",
      "Azure Disk Encryption Sets",
      "cert-manager",
      "IAM",
      "Keycloak",
      "SAST",
      "DAST",
      "Trivy",
      "OWASP ZAP",
      "SonarQube",
      "AWS Inspector",
      "AWS Shield",
      "CloudTrail",
      "AWS Audit Manager",
      "Azure Security Center",
      "Azure Policy"
    ]
  },
  {
    title: "Databases",
    titleFr: "Bases de données",
    description: "Relational, NoSQL and search engines.",
    descriptionFr: "Bases relationnelles, NoSQL et moteurs de recherche.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "SQLite",
      "RDS",
      "Azure SQL Database",
      "MongoDB",
      "DynamoDB",
      "Cosmos DB",
      "Redis",
      "Elasticsearch",
      "Apache Solr"
    ]
  },
  {
    title: "Storage",
    titleFr: "Stockage",
    description: "Distributed, object and file storage.",
    descriptionFr: "Stockage distribué, objet et fichier.",
    skills: [
      "Ceph",
      "Rook",
      "Longhorn",
      "OpenEBS",
      "GlusterFS",
      "OpenZFS",
      "S3",
      "Azure Blob Storage",
      "Azure File Storage",
      "GCP Cloud Storage",
      "MinIO"
    ]
  },
  {
    title: "Data engineering",
    titleFr: "Data engineering",
    description: "Streaming, batch pipelines and analytics.",
    descriptionFr: "Streaming, pipelines batch et analyse de données.",
    skills: [
      "Apache Kafka",
      "Spark",
      "Apache Airflow",
      "Hadoop",
      "HDFS",
      "Hive",
      "Pig",
      "MapReduce",
      "ZooKeeper",
      "Jupyter",
      "Power BI",
      "QuickSight"
    ]
  },
  {
    title: "ML & MLOps",
    titleFr: "ML et MLOps",
    description: "Model training, serving and machine learning operations.",
    descriptionFr:
      "Entraînement, serving et exploitation de modèles de machine learning.",
    skills: [
      "MLflow",
      "Kubeflow",
      "KServe",
      "BentoML",
      "GPU serving",
      "TensorFlow",
      "PyTorch",
      "Keras",
      "YOLO",
      "SSD",
      "NLP",
      "KNN",
      "Linear Regression",
      "Logistic Regression",
      "ANN",
      "CNN",
      "RNN"
    ]
  },
  {
    title: "Programming",
    titleFr: "Programmation",
    description: "Languages and frameworks for automation, backend and frontend.",
    descriptionFr:
      "Langages et frameworks pour l’automatisation, le backend et le frontend.",
    skills: [
      "Python",
      "Go",
      "Bash",
      "PowerShell",
      "Java",
      "C / C++",
      "JavaScript",
      "Node.js",
      "PHP",
      "HTML",
      "CSS",
      "Spring",
      "Spring Boot",
      "Java EE",
      "Django",
      "Flask",
      "FastAPI",
      "NestJS",
      "Laravel",
      "Symfony",
      "React",
      "React Native",
      "Next.js",
      "Bootstrap"
    ]
  },
  {
    title: "Ways of working",
    titleFr: "Méthodes de travail",
    description: "Practices and collaboration tools behind day-to-day delivery.",
    descriptionFr: "Pratiques et outils de collaboration au quotidien.",
    skills: [
      "DevOps",
      "DevSecOps",
      "SRE",
      "GitOps",
      "Cloud-native",
      "Microservices",
      "Agile / Scrum",
      "Git",
      "GitHub",
      "GitLab",
      "Jira",
      "Confluence",
      "Slack",
      "Microsoft Teams",
      "Webex",
      "Figma",
      "UML",
      "Merise"
    ]
  }
];

export const groupIcons: Record<string, string> = {
  "Cloud platforms": "i-lucide:cloud",
  "Compute & virtualization": "i-lucide:server",
  "Containers & orchestration": "i-lucide:container",
  Networking: "i-lucide:network",
  "IaC & automation": "i-lucide:braces",
  "CI/CD & GitOps": "i-lucide:git-branch",
  Observability: "i-lucide:activity",
  "Reliability & incident management": "i-lucide:life-buoy",
  "Cloud migration & DR": "i-lucide:cloud-cog",
  "Security & compliance": "i-lucide:shield-check",
  Databases: "i-lucide:database",
  Storage: "i-lucide:hard-drive",
  "Data engineering": "i-lucide:workflow",
  "ML & MLOps": "i-lucide:brain-circuit",
  Programming: "i-lucide:code",
  "Ways of working": "i-lucide:users"
};

export const skillIcons: Record<string, string> = {
  // Cloud platforms
  AWS: "i-logos:aws",
  Azure: "i-logos:microsoft-azure",
  "IBM Cloud": "i-simple-icons:ibmcloud",
  GCP: "i-logos:google-cloud",
  "On-premises": "i-lucide:server",
  DigitalOcean: "i-logos:digital-ocean-icon",
  EC2: "i-logos:aws-ec2",
  ELB: "i-logos:aws-elb",
  ECS: "i-logos:aws-ecs",
  ECR: "i-lucide:package",
  "Route 53": "i-logos:aws-route53",
  EKS: "i-logos:aws-eks",
  AKS: "i-logos:kubernetes",
  GKE: "i-logos:kubernetes",
  Lambda: "i-logos:aws-lambda",
  RDS: "i-logos:aws-rds",
  DynamoDB: "i-devicon:dynamodb",
  "Cosmos DB": "i-devicon:cosmosdb",
  "Azure Functions": "i-simple-icons:azurefunctions",
  CloudWatch: "i-logos:aws-cloudwatch",
  CloudTrail: "i-logos:aws-cloudtrail",
  IAM: "i-logos:aws-iam",
  KMS: "i-logos:aws-kms",
  "AWS Shield": "i-logos:aws-shield",
  "AWS Application Migration Service": "i-lucide:move-right",
  "AWS DMS": "i-lucide:database-zap",
  "Azure Resource Groups": "i-lucide:layers",
  "Azure Key Vault": "i-lucide:key-round",
  "Azure Disk Encryption Sets": "i-lucide:hard-drive",
  "Azure Network Security Groups": "i-lucide:shield-check",
  "Azure SQL Database": "i-devicon:azuresqldatabase",
  "Azure File Storage": "i-lucide:folder",
  "GCP Compute Engine": "i-lucide:server-cog",
  "GCP Cloud Storage": "i-lucide:cloud-upload",
  "Azure Policy": "i-lucide:scroll-text",
  "AWS Backup": "i-logos:aws-backup",
  "Azure Site Recovery": "i-lucide:rotate-ccw",

  // Containers & orchestration
  Kubernetes: "i-logos:kubernetes",
  Docker: "i-logos:docker-icon",
  LXD: "i-lucide:container",
  "Docker Swarm": "i-logos:docker-icon",
  Helm: "i-logos:helm",
  "Kubernetes Operators": "i-lucide:settings-2",
  "Service Mesh": "i-lucide:network",
  Traefik: "i-simple-icons:traefikproxy",

  // Infrastructure as code
  Terraform: "i-logos:terraform-icon",
  "HCP Terraform": "i-logos:terraform-icon",
  Ansible: "i-logos:ansible",
  AWX: "i-logos:ansible",
  "AWS CloudFormation": "i-logos:aws-cloudformation",
  "Azure ARM": "i-lucide:blocks",
  "terraform-docs": "i-lucide:file-code",
  TFLint: "i-lucide:scan-search",
  tfsec: "i-lucide:shield-check",

  // CI/CD & GitOps
  "GitLab CI/CD": "i-logos:gitlab",
  Jenkins: "i-logos:jenkins",
  "GitHub Actions": "i-logos:github-actions",
  "Azure DevOps": "i-simple-icons:azuredevops",
  "Travis CI": "i-logos:travis-ci",
  "AWS CodePipeline": "i-logos:aws-codepipeline",
  "AWS CodeCommit": "i-logos:aws-codecommit",
  CodeBuild: "i-logos:aws-codebuild",
  CodeDeploy: "i-logos:aws-codedeploy",
  Spinnaker: "i-logos:spinnaker",
  "Octopus Deploy": "i-logos:octopus-deploy",
  FluxCD: "i-logos:flux",
  Nexus: "i-simple-icons:sonatype",
  JFrog: "i-logos:jfrog",
  TeamCity: "i-logos:teamcity",

  // Security & compliance
  "HashiCorp Vault": "i-logos:vault-icon",
  "AWS Secrets Manager": "i-logos:aws-secrets-manager",
  "External Secrets": "i-lucide:key-round",
  "cert-manager": "i-lucide:badge-check",
  Trivy: "i-simple-icons:trivy",
  "OWASP ZAP": "i-lucide:scan-search",
  SonarQube: "i-logos:sonarqube",
  SAST: "i-lucide:file-search",
  DAST: "i-lucide:scan-eye",
  "AWS Inspector": "i-lucide:scan-eye",
  "Azure Security Center": "i-lucide:shield-check",
  "AWS Audit Manager": "i-lucide:clipboard-check",
  Keycloak: "i-simple-icons:keycloak",

  // SRE & observability
  Prometheus: "i-logos:prometheus",
  Grafana: "i-logos:grafana",
  Mimir: "i-lucide:line-chart",
  Tempo: "i-lucide:timer",
  Alloy: "i-lucide:workflow",
  Alertmanager: "i-lucide:bell-ring",
  VictoriaMetrics: "i-simple-icons:victoriametrics",
  Dynatrace: "i-logos:dynatrace-icon",
  Zabbix: "i-logos:zabbix",
  "Azure Monitor": "i-lucide:activity",
  ELK: "i-simple-icons:elastic",
  Loki: "i-lucide:scroll-text",
  "Fluent Bit": "i-simple-icons:fluentbit",
  Promtail: "i-lucide:file-text",
  "Blackbox Exporter": "i-lucide:scan-eye",
  ServiceNow: "i-lucide:ticket",
  Opsgenie: "i-logos:opsgenie",
  "SLI / SLO": "i-lucide:gauge",
  "N3 / L3": "i-lucide:wrench",

  // Data engineering & AI
  "Apache Airflow": "i-logos:airflow-icon",
  "Apache Kafka": "i-logos:kafka-icon",
  Spark: "i-logos:apache-spark",
  Hadoop: "i-logos:hadoop",
  HDFS: "i-lucide:folder-tree",
  Hive: "i-simple-icons:apachehive",
  MapReduce: "i-lucide:git-merge",
  Pig: "i-lucide:workflow",
  ZooKeeper: "i-lucide:network",
  TensorFlow: "i-logos:tensorflow",
  PyTorch: "i-logos:pytorch-icon",
  Keras: "i-simple-icons:keras",
  MLflow: "i-simple-icons:mlflow",
  Kubeflow: "i-lucide:workflow",
  YOLO: "i-simple-icons:yolo",
  SSD: "i-lucide:scan-eye",
  NLP: "i-lucide:message-square",
  Jupyter: "i-logos:jupyter",
  "Power BI": "i-simple-icons:powerbi",
  QuickSight: "i-logos:aws-quicksight",
  KNN: "i-lucide:scatter-chart",
  "Linear Regression": "i-lucide:line-chart",
  "Logistic Regression": "i-lucide:area-chart",
  ANN: "i-lucide:brain-circuit",
  CNN: "i-lucide:scan-eye",
  RNN: "i-lucide:repeat",

  // Databases & storage
  PostgreSQL: "i-logos:postgresql",
  MySQL: "i-logos:mysql",
  MariaDB: "i-logos:mariadb-icon",
  SQLite: "i-logos:sqlite",
  MongoDB: "i-logos:mongodb-icon",
  Redis: "i-logos:redis",
  Elasticsearch: "i-logos:elasticsearch",
  Ceph: "i-simple-icons:ceph",
  Rook: "i-lucide:blocks",
  GlusterFS: "i-lucide:network",
  OpenZFS: "i-simple-icons:openzfs",
  OpenEBS: "i-lucide:hard-drive",
  Longhorn: "i-lucide:hard-drive",
  S3: "i-logos:aws-s3",
  "Azure Blob Storage": "i-lucide:archive",
  MinIO: "i-simple-icons:minio",

  // Languages & development
  Python: "i-logos:python",
  Go: "i-logos:go",
  Java: "i-logos:java",
  "C / C++": "i-logos:c-plusplus",
  Bash: "i-logos:bash",
  PowerShell: "i-simple-icons:powershell",
  JavaScript: "i-logos:javascript",
  HTML: "i-skill-icons:html",
  CSS: "i-skill-icons:css",
  Bootstrap: "i-logos:bootstrap",
  "Node.js": "i-logos:nodejs-icon",
  PHP: "i-logos:php",
  React: "i-logos:react",
  "React Native": "i-logos:react",
  "Next.js": "i-logos:nextjs",
  Spring: "i-logos:spring",
  "Spring Boot": "i-simple-icons:springboot",
  "Java EE": "i-logos:java",
  Django: "i-logos:django",
  Flask: "i-logos:flask",
  FastAPI: "i-logos:fastapi",
  NestJS: "i-logos:nestjs",
  Laravel: "i-logos:laravel",
  Symfony: "i-logos:symfony",

  // Systems, networks & collaboration
  Linux: "i-logos:linux-tux",
  "AWS VPC": "i-logos:aws-vpc",
  "Azure VNet": "i-lucide:network",
  VPN: "i-lucide:shield-check",
  PHPIPAM: "i-lucide:network",
  Git: "i-logos:git",
  GitHub: "i-logos:github-icon",
  GitLab: "i-logos:gitlab",
  Jira: "i-logos:jira",
  Confluence: "i-logos:confluence",
  "VMware ESXi": "i-simple-icons:vmware",
  vSphere: "i-devicon:vsphere",
  Vagrant: "i-logos:vagrant",
  "Docker Hub": "i-logos:docker-icon",
  "AWS ECR": "i-lucide:package",
  "Azure Container Registry": "i-lucide:package",
  "GitLab Container Registry": "i-logos:gitlab",
  Slack: "i-logos:slack-icon",
  "Microsoft Teams": "i-logos:microsoft-teams",
  Webex: "i-simple-icons:webex",
  "Apache Solr": "i-logos:solr",
  Figma: "i-logos:figma",
  UML: "i-simple-icons:uml",
  Merise: "i-lucide:workflow",
  "pre-commit": "i-simple-icons:precommit",

  // Added with the résumé-aligned categories
  k3s: "i-simple-icons:k3s",
  Podman: "i-simple-icons:podman",
  containerd: "i-simple-icons:containerd",
  "TCP/IP": "i-lucide:arrow-left-right",
  UDP: "i-lucide:radio",
  "HTTP / HTTPS": "i-lucide:globe",
  TLS: "i-lucide:lock",
  DNS: "i-lucide:book-open",
  SSH: "i-lucide:terminal",
  "Terraform providers": "i-lucide:puzzle",
  "Argo CD": "i-logos:argo-icon",
  OpenTelemetry: "i-logos:opentelemetry-icon",
  Runbooks: "i-lucide:book-open",
  "Root-cause analysis": "i-lucide:search-check",
  "Capacity planning": "i-lucide:trending-up",
  "Chaos engineering": "i-lucide:flame",
  "Landing zones": "i-lucide:layout-grid",
  "Multi-account (AWS)": "i-lucide:users-round",
  "Multi-tenant (Azure)": "i-lucide:building-2",
  KServe: "i-lucide:rocket",
  BentoML: "i-simple-icons:bentoml",
  "GPU serving": "i-lucide:cpu",
  DevOps: "i-lucide:infinity",
  DevSecOps: "i-lucide:shield-check",
  SRE: "i-lucide:heart-pulse",
  GitOps: "i-lucide:git-pull-request-arrow",
  "Cloud-native": "i-lucide:cloud-cog",
  Microservices: "i-lucide:boxes",
  "Agile / Scrum": "i-lucide:kanban"
};

export const resumeUrl = "/cv-en.pdf";
export const frenchResumeUrl = "/cv-fr.pdf";
