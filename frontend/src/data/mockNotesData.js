export const SAMPLE_RECORDINGS = [
  {
    id: "lecture-dl",
    mode: "lecture",
    title: "CS482: Deep Learning & Attention Mechanisms",
    speaker: "Prof. Andrew Reynolds (Stanford AI Lab)",
    duration: "48 mins (Audio Sample 2:45)",
    topic: "Computer Science / Deep Learning",
    summary: "Comprehensive breakdown of the Attention Mechanism, comparing Recurrent Neural Networks (RNNs) with Transformer Self-Attention. Emphasizes quadratic memory complexity in self-attention and CUDA tensor parallel optimizations.",
    keyTakeaways: [
      "Traditional RNNs struggle with long-range dependencies due to vanishing gradients in backpropagation through time.",
      "Self-Attention computes compatibility scores between Query (Q), Key (K), and Value (V) matrices using scaled dot-product: Softmax(QK^T / sqrt(d_k)) * V.",
      "Multi-Head Attention enables the network to jointly attend to information from different representation subspaces.",
      "CUDA-accelerated kernel fusions (e.g. FlashAttention) solve memory bandwidth bottlenecks by computing attention in SRAM."
    ],
    definitions: [
      {
        term: "Self-Attention",
        definition: "An attention mechanism relating different positions of a single sequence in order to compute a representation of the sequence."
      },
      {
        term: "Scaled Dot-Product",
        definition: "Dividing QK^T by sqrt(d_k) prevents the dot products from growing large in magnitude for high dimensions, ensuring gradients do not vanish in the Softmax softmax function."
      },
      {
        term: "FlashAttention",
        definition: "An exact attention algorithm that reorders computation using GPU tiling to minimize slow High Bandwidth Memory (HBM) read/writes."
      }
    ],
    structuredNotes: [
      {
        heading: "1. The Bottleneck of Sequential Architectures",
        content: "LSTMs and GRUs process sequential data step-by-step. Hidden state h_t strictly depends on h_{t-1}, precluding parallel computation on modern GPU tensor cores."
      },
      {
        heading: "2. Transformer Architecture & Parallelization",
        content: "The Attention Is All You Need formulation replaces recurrence with positional encodings + self-attention, allowing full sequence parallelization during training on CUDA GPUs."
      },
      {
        heading: "3. Mathematical Formulation",
        content: "Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V. Query and Key dimensionality d_k scales the variance of the dot product back to 1."
      }
    ],
    quizQuestions: [
      {
        question: "Why is the scaling factor 1/sqrt(d_k) applied to the dot products in attention?",
        options: [
          "To speed up matrix multiplication",
          "To prevent dot products from becoming excessively large and pushing Softmax into near-zero gradient regions",
          "To reduce the dimension of the Value matrix",
          "To enforce non-negativity"
        ],
        correct: 1,
        explanation: "Large dot products push the softmax function into regions with extremely small gradients, impeding training."
      },
      {
        question: "What is the primary memory bottleneck addressed by FlashAttention on GPUs?",
        options: [
          "CPU-to-GPU PCIe transfer latency",
          "Memory bandwidth between GPU High-Bandwidth Memory (HBM) and on-chip SRAM",
          "Disk I/O read speeds",
          "L1 instruction cache misses"
        ],
        correct: 1,
        explanation: "FlashAttention optimizes IO-awareness by computing attention in fast SRAM blocks rather than repeatedly saving N x N intermediate matrices to slow HBM."
      }
    ],
    actionItems: [
      "Review Chapter 10 of Deep Learning text on Transformer Attention",
      "Complete CUDA kernel assignment on PyTorch custom matrix operations",
      "Submit midterm research proposal by Friday 5 PM"
    ],
    transcriptSnippet: "Good morning everyone. Today we are examining why the Transformer revolutionized natural language processing. In traditional recurrent architectures, every hidden state required the preceding timestep, completely stalling GPU parallelism. With self-attention, we project tokens into Query, Key, and Value spaces simultaneously across all sequence lengths..."
  },
  {
    id: "meeting-q3",
    mode: "meeting",
    title: "Executive Product Strategy & Q3 Roadmap Review",
    speaker: "Product Core Team (Design, Eng & Go-To-Market)",
    duration: "32 mins",
    topic: "Enterprise Strategy & Delivery",
    summary: "Reviewed Q2 metrics, resolved latency trade-offs in speech-to-text inference pipelines, and finalized milestones for the enterprise workspace rollout.",
    keyTakeaways: [
      "Speech-to-text inference latency reduced from 3.2s to 420ms through 8-bit quantization and TensorRT engine compilation.",
      "Enterprise security team approved SOC2 Type II compliance framework with end-to-end client-side encryption.",
      "Beta cohort for university campus pilots exceeded target by 140% with high lecture-note retention."
    ],
    definitions: [
      {
        term: "TensorRT Compilation",
        definition: "NVIDIA inference optimizer that fuses layers, selects optimal kernels, and quantizes weights to maximize throughput."
      },
      {
        term: "Client-Side Zero-Knowledge Encryption",
        definition: "Data encryption where only the user possesses the decryption keys; cloud servers cannot view raw transcripts or audio."
      }
    ],
    structuredNotes: [
      {
        heading: "1. Infrastructure & Inference Throughput",
        content: "Engineering presented benchmarks for the Whisper-large-v3 model running on A100 GPUs. Batch processing showed 12x real-time speedup with FP16 precision."
      },
      {
        heading: "2. Product UX & Student Experience",
        content: "User interviews showed that students prefer 1-page structured bulleted takeaways over full transcripts for exam revision."
      }
    ],
    quizQuestions: [
      {
        question: "What was the agreed primary metric for the Q3 Enterprise rollout?",
        options: [
          "Audio upload file size",
          "Sub-500ms note generation latency with zero-knowledge data encryption",
          "Social media share count",
          "Number of languages supported"
        ],
        correct: 1,
        explanation: "Low latency and enterprise encryption were highlighted as non-negotiable enterprise requirements."
      }
    ],
    actionItems: [
      "Engineering: Deploy TensorRT FP16 model to production cluster by Tuesday",
      "Design: Finalize revision flashcard cards and interactive quiz UI",
      "Security: Schedule external penetration audit for cloud storage buckets"
    ],
    transcriptSnippet: "Let's align on the Q3 priorities. The benchmark data shows that moving to fused CUDA kernels cut our p99 inference time down to 420ms. From an enterprise perspective, compliance and zero-knowledge encryption are our biggest sales drivers. Let's make sure the student pilot feedback informs our revision mode layout..."
  }
];

export const PIPELINE_STAGES = [
  { id: 1, name: "Audio Acquisition", desc: "Live mic, file upload, or lecture stream input", icon: "Mic", status: "complete" },
  { id: 2, name: "Audio Preprocessing", desc: "Noise suppression, 16kHz resampling, VAD chunking", icon: "Sliders", status: "complete" },
  { id: 3, name: "CUDA Speech-to-Text", desc: "Whisper ASR with TensorRT GPU acceleration", icon: "Cpu", status: "complete" },
  { id: 4, name: "Text Preprocessing", desc: "Speaker diarization, punctuation & segmentation", icon: "FileText", status: "complete" },
  { id: 5, name: "Semantic NLP Engine", desc: "Transformer attention across contextual relationships", icon: "Network", status: "complete" },
  { id: 6, name: "Knowledge Extraction", desc: "Topic detection, definitions, formula & entity parsing", icon: "Sparkles", status: "complete" },
  { id: 7, name: "Intelligent Summarization", desc: "Lossless conceptual distillation & key point synthesis", icon: "Layers", status: "complete" },
  { id: 8, name: "Structured Note Generation", desc: "Revision-oriented notes, flashcards & interactive quizzes", icon: "CheckCircle", status: "complete" },
];

export const CORE_FEATURES = [
  {
    icon: "Mic",
    title: "Smart Speech-to-Text",
    badge: "CUDA Accelerated",
    desc: "Transforms spoken content into accurate text with speaker diarization, handling multi-speaker lectures and technical terminology.",
    detail: "Whisper-large-v3 backed by NVIDIA TensorRT for sub-second processing."
  },
  {
    icon: "Brain",
    title: "Contextual Understanding",
    badge: "Deep Learning",
    desc: "Analyzes semantic connections across complex dialogues, categorizing concepts rather than blindly copying words.",
    detail: "Self-attention models detect topic transitions and core themes."
  },
  {
    icon: "Sparkles",
    title: "Intelligent Summaries",
    badge: "Loss-Free",
    desc: "Compresses 60-minute lectures into clear, structured summaries preserving key definitions, formulas, and arguments.",
    detail: "Reduces study and review time by up to 75%."
  },
  {
    icon: "FileCheck",
    title: "Structured Notes",
    badge: "Mode Specific",
    desc: "Outputs human-readable notes formatted with headings, bullet points, key takeaways, and action items tailored to your content type.",
    detail: "Specialized output modes for lectures, meetings, and research."
  },
  {
    icon: "Search",
    title: "Smart Knowledge Search",
    badge: "Vector Search",
    desc: "Search concepts and spoken ideas across all your historical sessions with semantic vector embeddings.",
    detail: "Find answers instantly without re-listening to hours of audio."
  },
  {
    icon: "GraduationCap",
    title: "Learning Intelligence",
    badge: "Active Recall",
    desc: "Automatically produces flashcards, interactive multi-choice quizzes, and revision prompts from your notes.",
    detail: "Turns passive listening into active, permanent mastery."
  }
];

export const COMPARISON_DATA = [
  { feature: "Primary Function", traditional: "Converts speech into raw verbatim text", autonotes: "Converts speech into structured knowledge" },
  { feature: "Output Format", traditional: "Huge wall of uninterrupted text", autonotes: "Hierarchical notes, bullets, definitions & formulas" },
  { feature: "Key Point Identification", traditional: "Manual — user must read and highlight everything", autonotes: "Automatic — AI extracts key insights and takeaways" },
  { feature: "Revision & Study", traditional: "Time-consuming and tedious to review", autonotes: "Built-in summaries, flashcards & auto-generated quizzes" },
  { feature: "Meeting Utility", traditional: "Transcript without structure", autonotes: "Instant decisions, action items, assignees & deadlines" },
  { feature: "Searchability", traditional: "Exact keyword matching only", autonotes: "Semantic vector search across concepts and ideas" },
  { feature: "Acceleration", traditional: "Standard CPU cloud transcription", autonotes: "GPU & CUDA accelerated parallel tensor pipeline" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Capture",
    subtitle: "Record or Upload",
    desc: "Upload any audio/video file (MP3, WAV, MP4) or capture directly with real-time browser recording.",
    icon: "UploadCloud",
    tech: "Lossless Audio Ingestion"
  },
  {
    step: "02",
    title: "Understand",
    subtitle: "AI Deep Learning Analysis",
    desc: "CUDA-accelerated speech recognition and transformer NLP process acoustics, context, and semantic meaning.",
    icon: "Cpu",
    tech: "TensorRT & Whisper Models"
  },
  {
    step: "03",
    title: "Organize",
    subtitle: "Automatic Structuring",
    desc: "Information is structured into headings, definitions, key takeaways, formulas, and action points.",
    icon: "LayoutList",
    tech: "Semantic Chunking & NLP"
  },
  {
    step: "04",
    title: "Learn & Act",
    subtitle: "Interactive Knowledge Layer",
    desc: "Review concise summaries, take interactive quizzes, test yourself with flashcards, or export to Markdown/PDF.",
    icon: "BookOpen",
    tech: "Active Recall Engine"
  }
];

export const PRODUCT_MODES = [
  {
    id: "lecture",
    name: "Study & Lecture Mode",
    target: "Students & Educators",
    desc: "Optimized for academic retention with core concepts, definitions, formulas, examples, revision bullet points, and auto-generated quizzes.",
    badge: "Education Favorite",
    icon: "GraduationCap",
    sampleItems: ["Concept Breakdown", "Formal Definitions", "Equation Explanations", "Interactive Study Quiz"]
  },
  {
    id: "meeting",
    name: "Executive & Meeting Mode",
    target: "Professionals & Teams",
    desc: "Engineered for business velocity: extracts critical decisions, assigned action items with deadlines, discussion topics, and executive summaries.",
    badge: "Business Productivity",
    icon: "Briefcase",
    sampleItems: ["Executive Summary", "Key Decisions Made", "Action Items & Owners", "Deadlines & Milestones"]
  },
  {
    id: "research",
    name: "Research & Seminar Mode",
    target: "Scholars & Scientists",
    desc: "Preserves technical depth: captures hypotheses, experimental findings, methodology details, literature references, and open questions.",
    badge: "Academic Rigor",
    icon: "FlaskConical",
    sampleItems: ["Hypotheses & Claims", "Experimental Findings", "Literature Citations", "Open Research Questions"]
  },
  {
    id: "interview",
    name: "Interview & Discussion Mode",
    target: "Podcasters & Journalists",
    desc: "Highlights guest insights, key quotes, question-and-answer pairs, narrative arcs, and content repurposing snippets.",
    badge: "Media & Journalism",
    icon: "MicVocal",
    sampleItems: ["Q&A Mapping", "Memorable Quotes", "Biographical Notes", "Content Repurposing Ideas"]
  }
];

export const PRICING_PLANS = [
  {
    name: "Starter / Free",
    price: "$0",
    period: "forever",
    desc: "Perfect for testing AutoNotes AI on short lectures and discussions.",
    features: [
      "120 minutes of audio processing per month",
      "Standard Speech-to-Text transcription",
      "Basic structured notes & summaries",
      "Export to Markdown & Text",
      "Community support"
    ],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Student Scholar",
    price: "$8",
    period: "per month",
    desc: "Designed for university students and educators seeking academic excellence.",
    features: [
      "1,500 minutes of processing per month",
      "Lecture mode with formula & definition extraction",
      "Auto-generated revision quizzes & flashcards",
      "Full transcript + time-synced audio playback",
      "Semantic vector search across semester notes",
      "Export to PDF, Notion, and Markdown"
    ],
    cta: "Get Student Access",
    popular: true
  },
  {
    name: "Pro & Executive",
    price: "$19",
    period: "per month",
    desc: "For professionals, consultants, and leaders who attend back-to-back meetings.",
    features: [
      "Unlimited audio & video processing",
      "Meeting mode: automatic action items & decisions",
      "Priority CUDA GPU acceleration tier",
      "Multi-speaker diarization with speaker names",
      "Integrations with Zoom, Google Meet & Slack",
      "End-to-end client-side encryption"
    ],
    cta: "Upgrade to Pro",
    popular: false
  },
  {
    name: "Enterprise & Campus",
    price: "Custom",
    period: "annual contract",
    desc: "For institutions and enterprises requiring custom infrastructure and privacy.",
    features: [
      "Dedicated GPU inference instances (A100/H100)",
      "Private on-premise or sovereign cloud deployment",
      "Single Sign-On (SSO) & advanced RBAC",
      "HIPAA, FERPA & SOC2 Type II compliance",
      "Custom vocabulary & domain model fine-tuning",
      "Dedicated account manager & SLA"
    ],
    cta: "Contact Enterprise Team",
    popular: false
  }
];
