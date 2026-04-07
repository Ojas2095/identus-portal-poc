# 🚀 Hyperledger Identus - Identity Portal PoC

**Live Demo**: [Click here to view the live dynamic prototype](https://Ojas2095.github.io/identus-portal-poc/)

This repository is a Proof-of-Concept built for the **LFX Mentorship (Summer 2026)** application targeting the Hyperledger Identus Identity Portal project. 

## ⚡ Overview
I have engineered this application to demonstrate structural mastery over the exact tech stack required by the mentorship:
- **React 18 & TypeScript (Strict)**: Strong typing across all components.
- **Vite**: Blazing fast build tooling and HMR capabilities.
- **Redux Toolkit**: Production-grade state management. 
- **Tailwind CSS v4**: A highly scalable design system (avoiding monolithic UI kits).

## 🛠️ Architecture Mock
This PoC currently implements an interactive **Redux Provider State**. By clicking "Connect Cloud Agent", the frontend actively dispatches lifecycle actions (`idle` -> `connecting`), simulates an `@hyperledger/identus-sdk` promise resolution, and injects a mock JSON-LD `VerifiableCredential` into the Redux Store, which the UI automatically decodes and renders. 

## 👨‍💻 Applicant Details
- **Name:** Ojas
- **Profile:** Full-Stack Engineer / Startup Founder (NaviiGO)
- **Status:** Actively seeking the Summer 2026 Mentorship. Ready to integrate standard SSI libraries, Cardano Wallet (`@meshsdk`), and the Identus Edge Agent environments.
