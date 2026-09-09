export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "AI/ML" | "Software Engineering" | "Web";
  problem: string;
  built: string;
  evidence: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  linkStatus: "ready" | "coming-soon";
  details?: {
    overview: string;
    keyHighlights: string[];
    technicalArchitecture: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "mahalang",
    title: "MahaLang",
    tagline: "Custom Programming Language",
    category: "Software Engineering",
    problem: "Demonstrate how source code can be transformed into executable behavior through a complete language pipeline.",
    built: "A three-stage lexer -> parser -> interpreter workflow supporting 15+ grammar rules.",
    evidence: "Correctly parses and executes 50+ test programs.",
    technologies: ["Python", "Compiler Design", "Parsing"],
    repoUrl: undefined, // [link needed]
    liveUrl: undefined, // [link needed]
    linkStatus: "coming-soon",
    details: {
      overview: "MahaLang is an original programming language implementation in Python featuring a full custom pipeline from source text tokenization to evaluation. Built from scratch to master the mechanics of grammars, abstract syntax trees, and evaluation loops.",
      keyHighlights: [
        "Lexer: Tokenizes source code into distinct tokens with precise positional error tracking.",
        "Parser: Implements 15+ grammar rules translating tokens into an Abstract Syntax Tree (AST).",
        "Interpreter: Traverses the AST recursively to evaluate runtime expressions and manage environment scopes.",
        "Verified with 50+ diverse test programs covering arithmetic, logic, flow control, and scoping.",
      ],
      technicalArchitecture: [
        "Lexical Analysis: Regex-based pattern matching and tokenizer state machine.",
        "Syntactic Analysis: Recursive descent parsing with precedence climbing for expressions.",
        "Semantic Execution: Tree-walking evaluator with lexical scoping and environment bindings.",
      ],
    },
  },
  {
    slug: "conceptfix",
    title: "ConceptFix",
    tagline: "AI-Based Learning Assistant",
    category: "AI/ML",
    problem: "Long or overly technical explanations make complex topics harder to learn.",
    built: "An adaptive explanation workflow that creates contextual, structured responses.",
    evidence: "Reduced average explanation length by 40% while maintaining 85%+ user-rated clarity across internal tests on 20 topics.",
    technologies: ["Python", "NLP"],
    repoUrl: undefined, // [link needed]
    liveUrl: undefined, // [link needed]
    linkStatus: "coming-soon",
    details: {
      overview: "ConceptFix is an NLP-driven educational tool designed to distill dense, multi-layered technical subjects into clear, digestible, structured explanations tailored for students.",
      keyHighlights: [
        "Adaptive Simplification: Dynamically restructures complex paragraphs into bulleted, hierarchical explanations.",
        "Clarity-focused NLP: Employs natural language processing techniques to filter fluff while preserving core conceptual integrity.",
        "Quantified Results: Reduced average explanation length by 40% in benchmark tests.",
        "Maintained 85%+ user-rated clarity across internal testing across 20 distinct topics.",
      ],
      technicalArchitecture: [
        "Text Preprocessing: Tokenization, stopword normalization, and sentence structure parsing.",
        "Concept Extraction: Identifies core keywords, definitions, and dependent relationships.",
        "Synthesis Engine: Structures concise, bite-sized summaries with clear examples.",
      ],
    },
  },
  {
    slug: "ai-copilot",
    title: "AI Copilot",
    tagline: "AI Notes Assistant",
    category: "AI/ML",
    problem: "Raw notes are difficult to organize and revisit efficiently.",
    built: "A summarization and content-organization workflow for knowledge management.",
    evidence: "Improved learning efficiency through automated summarization and structured note synthesis.",
    technologies: ["Python", "AI", "NLP"],
    repoUrl: undefined, // [link needed]
    liveUrl: undefined, // [link needed]
    linkStatus: "coming-soon",
    details: {
      overview: "AI Copilot is an intelligent note-taking and knowledge structuring assistant that transforms unstructured thoughts, lectures, and transcripts into organized, easily reviewable notes.",
      keyHighlights: [
        "Automated Synthesis: Converts raw, unstructured text streams into clear headings, bullets, and action items.",
        "Context Preservation: Maintains technical vocabulary and key details without loss of meaning.",
        "Learning Workflow: Streamlines revision cycles and study preparation by reducing information overload.",
      ],
      technicalArchitecture: [
        "Document Ingestion: Parses multi-format text and lecture notes.",
        "Summarization Pipeline: Extracts key concepts and generates structured outline blocks.",
        "Export Layer: Outputs clean Markdown formatted for quick study and reference.",
      ],
    },
  },
];
