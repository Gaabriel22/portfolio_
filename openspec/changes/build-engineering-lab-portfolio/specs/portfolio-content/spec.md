## ADDED Requirements

### Requirement: Factual professional narrative

The site SHALL present Gabriel's identity, role, location, professional summary, experience, skills, education, public links, and contact details only from approved verified content.

#### Scenario: Visitor reads professional profile

- **WHEN** the homepage is rendered
- **THEN** it presents a coherent Portuguese professional narrative without invented claims, clients, metrics, seniority labels, or years of experience

#### Scenario: Private business identity remains private

- **WHEN** public content, metadata, or structured data is generated
- **THEN** the private company name, legal name, and CNPJ are absent unless a later explicit approval changes the requirement

### Requirement: Configurable selected work

The content model SHALL allow each selected-work item to be enabled, disabled, and reordered without changing section components.

#### Scenario: Project is disabled

- **WHEN** a selected-work item is marked as disabled
- **THEN** it is absent from visible content, navigation, metadata, and structured data without leaving an empty layout slot

### Requirement: Evidence-first project presentation

Each visible selected-work item SHALL present only verified problem context, Gabriel's role, architecture or technical decisions, technology, result evidence, and available public links.

#### Scenario: Project has no screenshot

- **WHEN** a selected-work item has no approved image
- **THEN** the site uses truthful diagrams, typography, and evidence instead of a fabricated screenshot or product interface

#### Scenario: Fictional project is presented

- **WHEN** Faro Energia is visible
- **THEN** its fictional nature and demonstrative metrics remain explicit near the project content

### Requirement: Direct contact paths

The site SHALL provide accessible direct links to email, LinkedIn, and GitHub without collecting visitor data.

#### Scenario: Visitor chooses contact

- **WHEN** the visitor activates a contact method
- **THEN** the browser opens the appropriate trusted external destination or email action without submitting data to the portfolio
