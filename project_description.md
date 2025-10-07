## Case Title
AI CV & Job Application Assistant

## Background
Many students find it challenging to adapt their CVs and cover letters to specific job advertisements. Doing so requires strong writing skills and the ability to emphasize the most relevant experiences. At the same time, employers are increasingly using automated recruitment systems (ATS) to filter applications based on keywords and structure. An AI-powered tool can help students by creating customized applications, suggesting improvements to their CVs, identifying missing qualifications, and providing insights into how AI is actually used in modern recruitment processes.

## Purpose
This project is to develop a prototyp of an AI-based tool that assists students, by taking their CV and job advertisement as input, and improving their job application. The tool will generate customized cover letters, provide feedback on CV, conduct gap analysis against qualifications required to the job, and optimize documents for ATS systems. (The tool will be used only for academic purposes, not for actual recruiment.)

## Target Users
For university and college students applying for internships or part-time jobs, as well as for adademic insitiutions seeking to better support students in their career development.

## Core Functionality

### Must Have (MVP)
- A user-friendsly tool to:
  - user regitration and authentication.
  - upload, read, update and delete feature for CVs (PDF/DOC/TXT) and job advertisement (plain text).
- Implementation of AI support (NLP and text generation) to:
  - analyze and produce documents, as well as to provide suggestions for improvements on the CV.
  - conduct gap analysis, keyword matching, and ATS optimization.
  - generate customized cover letters (DOC/PDF/TXT).
- Option to select tone and style preferences for cover letters.
- Encrypted storage of all personal information and documents.
- User data is deleted after use, and no personal information is shared externally.

### Nice to Have
- Emphasis on transparency in AI suggestions (explaining why a recommendation is made).
- Awareness of biases and limitations in AI models.

## Data Requirements
- Students' own CVs (PDF/DOC/TXT) with name, education, work experience, qualifications.
- Job advertisements (plain text) with job title, description, required qualifications, keywords.
- User preferences about tone and style of generated documents.


## User Stories
1. As a student, I want to upload my CV and a job advertisement to get a customized cover letter.
2. As a student, I want to receive suggestions for improving my CV and to identify qualifications so that it better matches the job requirements.
3. As a student, I want the tool to optimize my CV so that my application has a higher change of passing the ATS-filters.

## Technical Constraints
- Support both Norwegian and English languages.
- Ensuring privacy and secure handling of sensitive data.
- No direct integration with real recruitment systema, ATS optimization will be simulated.
- Frontend: React/Next.js with simple user authentication.
- Backend: Node.js/Python (Flask/FastAPI).
- AI engine: Use of NLP models (e.g. Open AI GPT-5 or Gemini CLI 2.5-pro/flash).
- Database: Encrypted storage in PostgreSQL or MongoDB.
- Authentication: OAuth 2.0 / JWT tokens.

## Success Criteria
- A working prototype with upload, analysis, and generation functionality:
  - Input: students' own CVs (PDF/DOC/TXT), job advertisements (plain text) and option tone/style
  - AI analysis: gap analysis, keyword matching, ATS check.
  - Output: Cover letter, CV proposal and analysis overview.
- A tool that provides students with a realistic experience of AI in recruitment.
- Increased understanding of how to improve CVs and cover letters.

## Workmethod and resurses
- Agile/Scrum with short iterations and frequent deliveries.
- Four students (responsibilities equally distributed).
- Access to OpenAI/Gemini CLI.
- GitHub for version control.
- Visual Studio Code, Docker (for development environment).