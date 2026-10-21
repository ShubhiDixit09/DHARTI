# Software Requirements Specification (SRS)
## Project Name: DHARTI (Evidence-Backed National Land Acquisition Control Plane)
**Problem Statement ID:** SIH 26016  
**Repository:** [https://github.com/ShubhiDixit09/DHARTI.](https://github.com/ShubhiDixit09/DHARTI.)  
**Version:** 1.3.0-modular  
**Status:** Approved Living Specification  
**Architecture:** Pure Modern C++17 Modular Control Plane  

---

## Document Control & Chapter Navigation

This specification is organized into modular chapters, each detailing a specific layer of the DHARTI system architecture:

| Chapter | Document | Topic & Purpose |
| :--- | :--- | :--- |
| **00** | [Index & Executive Summary](00_index.md) | Document control, revision history, and problem overview. |
| **01** | [Introduction & Scope](01_introduction_and_scope.md) | Purpose, definitions, four core jobs (Exchange, Prove, Coordinate, Decide). |
| **02** | [Non-Negotiable Invariants](02_non_negotiable_invariants.md) | Seven architectural rules (No status without evidence, no destructive overwrite, etc.). |
| **03** | [Logical Architecture](03_logical_architecture_and_components.md) | Federated multi-tier architecture and component responsibilities. |
| **04** | [Statutory Workflow Stages](04_workflow_stages.md) | End-to-end 8 statutory stages from Initiate to Assure. |
| **05** | [Decoupled State Machines](05_decoupled_state_machines.md) | Independent state lifecycles for Parcel, Claimant, Payment, and R&R. |
| **06** | [Deterministic Algorithms](06_deterministic_algorithms.md) | PCI mathematical formula, unlock simulation, contradiction engine, and SIA rules. |
| **07** | [Canonical Event Model](07_canonical_event_model.md) | Bitemporal event envelope, SHA-256 provenance, and immutable event store. |
| **08** | [Federated Source Adapters](08_federated_adapters.md) | Land Record (RoR/Cadastral), Court (eCourts/RCCMS), and Finance (PFMS) adapter contracts. |
| **09** | [Security, Privacy & Governance](09_security_privacy_governance.md) | PII tokenization, ABAC/RBAC, field-level redaction, and audit logging. |
| **[10](10_acceptance_and_demo_scenarios.md)** | [Acceptance & Demo Walkthrough](10_acceptance_and_demo_scenarios.md) | Acceptance criteria (AT-01 to AT-08) and exact 4-minute demo scenario. |
| **[11](11_mobile_control_plane_and_offline_survey.md)** | [Mobile Control Plane & Offline Field Survey](11_mobile_control_plane_and_offline_survey.md) | PWA standalone installation, native Android APK shell, offline corridor caching, and touch ergonomics. |
| **[12](12_visual_intelligence_and_decision_analytics.md)** | [Visual Intelligence & Decision Analytics](12_visual_intelligence_and_decision_analytics.md) | Interactive multi-dimensional charts (Stage Funnel, PFMS Escrow, 5-Corridor Benchmark, Section 25 SLA Velocity) with 100% offline bundled Chart.js runtime. |
| **[13](13_statutory_award_calculator_and_kisan_transparency.md)** | [Statutory Award Calculator & Citizen Transparency](13_statutory_award_calculator_and_kisan_transparency.md) | RFCTLARR First Schedule deterministic compensation math ($1.0\times$–$2.0\times$ factor, assets, $100\%$ solatium, $12\%$ interest), Kisan Seva Portal with Hissa residual land certification, and 5-stage lifecycle stepper. |
| **[14](14_grand_finale_multi_corridor_and_universal_ingestion.md)** | [Grand Finale Multi-Corridor GIS & Universal Ingestion](14_grand_finale_multi_corridor_and_universal_ingestion.md) | Multi-state real administrative records across 5 national expressways, dynamic Leaflet geodetic boundary re-centering (`map.fitBounds`), and universal custom CSV/JSON polygon synthesizer. |
| **[15](15_real_world_data_and_scraper_pipeline.md)** | [Real-World Scraper Pipeline & Universal Cadastral Data Ingestion](15_real_world_data_and_scraper_pipeline.md) | End-to-end scraper pipeline converting raw government portal text/tables into structured cadastral entities with WGS84 polygon WKTs and SHA-256 provenance. |
| **[16](16_universal_real_data_feature_harmonization.md)** | [Universal Real Data Harmonization Across Features](16_universal_real_data_feature_harmonization.md) | Universal binding of authentic scraped government records across all 9 primary features, analytical engines, and citizen tools. |
| **[17](17_broken_highway_pci_ribbon_and_officer_ui.md)** | [PCI Visual Ribbon & Officer-First Interface](17_broken_highway_pci_ribbon_and_officer_ui.md) | Physical asphalt corridor continuity ribbon (124px) with fracture gap diagnostics, 1-click frontage unlock simulator, streamlined officer role modal, and non-intrusive multi-lingual NICCI voice synthesis. |
| **[18](18_navigation_modes_universal_hindi_and_card_elevation.md)** | [Navigation Modes, Universal Hindi & Card Elevation](18_navigation_modes_universal_hindi_and_card_elevation.md) | Navigation View Modes (SIH Pitch, Executive MoRTH, Legal, All 9 Modules) with 5-step storyboard stepper, universal dynamic Hindi translation across visible DOM, 100x card elevation across all 9 panels, language-first NICCI splash with phonetic normalization, and 440px executive tools pop-up. |
| **[19](19_proposal_gateway_and_rest_api.md)** | [e-Adhigrahan Gateway & Threaded REST API](19_proposal_gateway_and_rest_api.md) | e-Adhigrahan digital proposal requisition portal (PS 26016 Core Requirements 1 & 2), 5-Gate quasi-judicial clearance pipeline, and high-concurrency threaded Python-C++ REST API server (`dharti_api_server.py`). |
| **[20](20_money_flow_voice_ai_and_navigator.md)** | [PFMS Money Flow, Voice AI & Priority Navigator](20_money_flow_voice_ai_and_navigator.md) | PFMS ₹800 Cr Canvas Particle Physics Sankey, NICCI 6-language Indic voice synthesis with female pitch calibration, WhatsApp Kisan Bot with telephone calling (`📞`), and Quick Go-Through 10-flagship GoI priority navigator. |
| **[21](21_cpp_backend_compute_backbone_and_c_abi_gateway.md)** | [Native C++ Compute Backbone & C-ABI Gateway](21_cpp_backend_compute_backbone_and_c_abi_gateway.md) | Pure C++17/C++20 native compute backbone (`dharti_core.dll` / `libdharti_core.so`), direct ctypes C-ABI dispatch, sub-millisecond PCI interval merging, 7-rule contradiction engine, and statutory query diagnostics. |

---

## Document Revision History

| Version | Date | Author / Role | Summary of Changes |
| :--- | :--- | :--- | :--- |
| **1.0.0** | 2026-09-05 | Antigravity AI / Bhavesh Bhardwaj | Initial monolithic baseline synthesized from SIH 26016 specification. |
| **1.1.0** | 2026-09-05 | Antigravity AI / Bhavesh Bhardwaj | Added Native C++ Acceleration specifications (Section 7.1.1). |
| **1.2.0** | 2026-09-05 | Antigravity AI / Bhavesh Bhardwaj | Converted codebase structure to 100% pure C++17 modular architecture. |
| **1.3.0** | 2026-09-05 | Antigravity AI / Bhavesh Bhardwaj | Modularized SRS into multi-chapter directory format with federated adapter specifications. |
| **1.4.0** | 2026-09-16 | Antigravity AI / Bhavesh Bhardwaj | Added Standalone Android APK specifications with POSIX asset resolution and virtual HTTPS origin interception. |
| **1.5.0** | 2026-09-16 | Antigravity AI / Bhavesh Bhardwaj | Added FR-MOB-05: Strict zero-overflow viewport enforcement, mobile bottom navigation bar, and hardware-accelerated WebView rendering. |
| **1.6.0** | 2026-09-19 | Antigravity AI / Shubhi Dixit | Added Chapter 12 (FR-VI-01 to FR-VI-06): Real-Time Multi-Dimensional Visual Analytics Suite with 100% offline Chart.js bundle and reactive DataStore integration. |
| **1.7.0** | 2026-09-19 | Antigravity AI / Shubhi Dixit | Added Chapter 13: RFCTLARR Statutory Award Calculator & Kisan Seva Citizen Portal. |
| **1.8.0** | 2026-09-19 | Antigravity AI / Shubhi Dixit | Added Chapter 14: Grand Finale Multi-Corridor GIS Ingestion & Universal Dataset Synthesizer. |
| **1.9.0** | 2026-09-25 | Antigravity AI / Shubhi Dixit | Added Chapter 17: Physical Corridor Continuity (PCI) Asphalt Ribbon, 1-Click Frontage Simulator, Officer Persona Modal Refinement, and Non-Intrusive Multi-Language NICCI AI Assistant. |
| **2.0.0** | 2026-09-26 | Antigravity AI / Shubhi Dixit | Added Chapter 18: Navigation View Modes, Universal Hindi Localization, Executive 100x Card Elevation, and Language-First NICCI Assistant. |
| **2.1.0** | 2026-09-26 | Antigravity AI / Shubhi Dixit | Added Chapter 19: e-Adhigrahan Proposal Gateway & High-Concurrency Threaded REST API Architecture. |
| **2.2.0** | 2026-09-27 | Antigravity AI / Shubhi Dixit | Added Chapter 20: PFMS Public Money Flow, 6-Language Indic Voice AI, WhatsApp Voice Calling, and Quick Go-Through Priority Navigator. |
| **2.3.0** | 2026-09-28 | Antigravity AI / Shubhi Dixit | Added Chapter 21: Native C++17/C++20 Compute Backbone, C-ABI Shared Library Dynamic Dispatch, and Sub-Millisecond Gateway Integration. |

| **2.4.0** | 2026-10-21 | Antigravity AI / Shubhi Dixit | Added Chapter 22: Officer Workflow Reactivity, Dynamic Highway Ribbon Ingestion, and Active Operating Guidance Console. |
