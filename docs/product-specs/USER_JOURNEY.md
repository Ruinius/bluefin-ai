# User Journey: AI Agent Research Report Generation

This document outlines the user journey for a new user creating a complex research report using Bluefin AI.

## 1. Authentication
- The user arrives at the platform and logs in using one of the available options:
  - Email
  - Google
  - GitHub

## 2. Workspace Initialization
- As a new user with no saved workspaces, the system automatically prompts her to create a new persistent workspace.
- She names the workspace and proceeds.

## 3. Data Ingestion
- The user uploads some local files relevant to her research.
- She also notices and has the option to connect files from external sources:
  - Google Drive
  - GitHub

## 4. Structured Prompting
The user writes her prompt in a highly structured form designed for AI Agents. The form includes gray pre-fills to guide the user:

1. **Overall Instructions (System Prompt)**: Sets the tone, styling, and context.
   - *Example pre-fill*: "You are a veteran civil engineer, and your tone is straightforward."
   - *User input*: "You are a senior tech industry analyst. Your tone is objective, analytical, and professional."
2. **Task 1**: "What is the first step?"
   - *User input*: "Search for recent studies and news articles regarding AI agent deployment in various industries."
3. **Task 2**: "What is the second step?"
   - *User input*: "Analyze the impact of these agents on job displacement vs. job creation."
4. **Task 3**: "What is the third step?"
   - *User input*: "Synthesize the findings into a coherent structure for a report."
5. **Success Criteria**: "How should the agent know that it achieved your goals?"
   - *User input*: "A comprehensive 5-page research report is generated, covering both positive and negative impacts with data backing."
6. **Final Instructions**: "AI follows the last portion of the prompt most closely."
   - *Example pre-fill*: "Do not hallucinate and cite all sources."
   - *User input*: "Ensure all claims are cited. Do not hallucinate data. The final output must be exactly 5 pages when formatted."

*The specific goal defined by the user is to write a 5-page research report on how AI agents are impacting the job market.*

## 5. Prompt Optimization
- The user clicks the **Magic Wand** button.
- The LLM re-writes the complex, multi-part prompt to be more optimized for an AI Agent's execution flow.

## 6. Execution and Real-time Monitoring
- The user hits the **Start** button.
- The interface updates to show the AI Agent "thinking" and "working".
- In the Workspace screen, new files start to appear in real-time as the AI Agent spawns sub-agents to find and process relevant source materials.

## 7. Intervention (Pause & Edit)
- The user realizes she made a mistake in her initial instructions or forgot a critical constraint.
- She hits the **Pause** button.
- She goes back to the prompt form to fix the mistake.
- The system offers two choices:
  - Restart fresh
  - Continue
- She chooses to **Continue**.

## 8. Completion and Output
- All the research sub-agents complete their tasks.
- The writing sub-agent starts its task.
- The writing sub-agent opens **Google Docs** (via integration).
- The writing sub-agent writes the final 5-page report directly into the Google Doc.
