// Skill categories. Plain strings are tech names shared by every locale;
// `{ term }` items are translated through the dictionary `skills.terms`.
export type SkillTermId =
  | "dependencyInjection"
  | "restfulApis"
  | "oop"
  | "designPatterns"
  | "lambdaExpressions"
  | "nTierArchitecture"
  | "aiAgents"
  | "aiSdlc"
  | "promptEngineering"
  | "rapidPrototyping"
  | "agile"
  | "selfLearning"
  | "storedProcedures"
  | "views"
  | "tempTables"
  | "transactions"
  | "indexes"
  | "queryOptimization"
  | "sharedLibraries"
  | "semver"
  | "reactPersonal"
  | "e2eTesting"
  | "codeReview"
  | "qaIncidentPrevention"
  | "technicalDocumentation";

export type SkillItem = string | { term: SkillTermId };

export const skillCategories = [
  {
    id: "backend",
    items: [
      "C#",
      "Visual Basic",
      ".NET 8 / .NET 10",
      "ASP.NET Core Web API",
      "ASP.NET MVC",
      "Web Forms",
      ".NET Framework",
      "EF Core",
      "Dapper",
      "LINQ",
      { term: "lambdaExpressions" },
      "Async/Await",
      { term: "dependencyInjection" },
      { term: "restfulApis" },
      { term: "oop" },
      { term: "designPatterns" },
      { term: "nTierArchitecture" },
      "Clean / Hexagonal Architecture",
    ],
  },
  {
    id: "databases",
    items: [
      "Microsoft SQL Server",
      "T-SQL",
      { term: "storedProcedures" },
      { term: "views" },
      { term: "tempTables" },
      { term: "transactions" },
      { term: "indexes" },
      { term: "queryOptimization" },
      "PostgreSQL",
      "MariaDB",
      "Supabase",
      "MongoDB",
      "Firestore",
    ],
  },
  {
    id: "integrations",
    items: [
      "MES",
      "SAP",
      "Okta",
      "Windows Identity",
      "OAuth2 / OIDC",
      "JWT",
      { term: "sharedLibraries" },
      { term: "semver" },
    ],
  },
  {
    id: "ai",
    items: [
      "Claude Code",
      { term: "aiAgents" },
      { term: "aiSdlc" },
      { term: "promptEngineering" },
      { term: "rapidPrototyping" },
      { term: "agile" },
      { term: "selfLearning" },
    ],
  },
  {
    id: "cloud",
    items: ["Microsoft Azure", "Azure DevOps", "Git", "GitHub Actions", "Docker", "IIS Web Server", "Firebase", "GCP"],
  },
  {
    id: "frontend",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Vue 3",
      "Astro",
      "Angular",
      { term: "reactPersonal" },
      "Tailwind CSS",
      "Bootstrap",
      "HTML5/CSS3",
    ],
  },
  {
    id: "testing",
    items: [
      "Unit Testing (xUnit/NUnit)",
      { term: "e2eTesting" },
      { term: "codeReview" },
      { term: "qaIncidentPrevention" },
      { term: "technicalDocumentation" },
      "ADRs",
    ],
  },
] as const satisfies readonly { id: string; items: readonly SkillItem[] }[];

export type SkillCategoryId = (typeof skillCategories)[number]["id"];
