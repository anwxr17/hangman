# Software Requirements Specification
## for
# Modern Hangman Game

**Version 1.0 approved**  
**Prepared by anwar abdulkadir awal**  
**FINAL INTERNATIONAL UNIVERSITY**  
**FACULTY OF ENGINEERING**  
**Date created: March 29, 2026**

---

## Table of Contents
1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [External Interface Requirements](#3-external-interface-requirements)
4. [System Features](#4-system-features)
5. [Other Nonfunctional Requirements](#5-other-nonfunctional-requirements)
6. [Other Requirements](#6-other-requirements)

---

## Revision History
| Name | Date | Reason For Changes | Version |
| :--- | :--- | :--- | :--- |
| anwar abdulkadir awal | 03/29/2026 | Initial Draft | 1.0 |

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to specify the software requirements for the "Modern Hangman Game" Version 1.0. This SRS covers the entirety of the system as it is a complete, standalone client-side web application.

### 1.2 Document Conventions
This document follows standard typographical conventions. Main headings are formatted in bold and large font sizes. System requirements and specific feature IDs are labeled sequentially (e.g., REQ-1, REQ-2) for easy tracking and reference.

### 1.3 Intended Audience and Reading Suggestions
This document is primarily intended for course instructors, UI/UX designers, and software developers evaluating or extending the project. 
- Readers should begin with **Section 1 and 2** to gain a high-level understanding of the project's purpose and scope.
- Developers should focus strictly on **Section 3 and 4** for interface constraints and functional requirements.

### 1.4 Product Scope
The "Modern Hangman Game" is a browser-based, interactive web application designed to provide users with a fun, engaging, and beautifully designed word-guessing game. The software aims to demonstrate efficient DOM manipulation, state management, and responsive CSS styling (including a dark/light mode toggle). Its primary object is to entertain users while testing their vocabulary across distinct word categories.

### 1.5 References
- N/A

---

## 2. Overall Description

### 2.1 Product Perspective
The Modern Hangman Game is a new, self-contained web product. It operates entirely within the user's web browser on the client side. No external backend servers, APIs, or databases are required, ensuring zero latency and 100% uptime for local users.

### 2.2 Product Functions
The major functions the user can perform include:
- Selecting a word category from a predefined list.
- Toggling between dark mode and light mode aesthetics.
- Inputting guesses using a physical hardware keyboard or an on-screen graphical keyboard.
- Viewing visual feedback for guesses (animated revealed letters, Hangman SVG drawing progression).
- Restarting the game or changing categories upon winning or losing.

### 2.3 User Classes and Characteristics
- **Casual Gamers / Students:** The primary user class. They require an intuitive interface, clear instructions, and rapid responsiveness to enjoy the game. Technical expertise is low; therefore, no complex setup or installations are required.

### 2.4 Operating Environment
The software operates within any modern web browser (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge). It is built to be responsive, meaning it can run on traditional desktop computers, laptops, tablets, and mobile devices natively.

### 2.5 Design and Implementation Constraints
- The project must be implemented purely using Vanilla web technologies: HTML5, CSS3, and JavaScript (ES6+).
- The use of external JavaScript frameworks (such as React, Vue, or Angular) is prohibited to demonstrate raw JS DOM skills.
- The use of external CSS frameworks (such as TailwindCSS or Bootstrap) is prohibited.

### 2.6 User Documentation
The product does not require an external user manual, as the gameplay instructions are self-evident and communicated directly through the UI.

### 2.7 Assumptions and Dependencies
- **Assumption:** The user's device has a functional web browser with JavaScript enabled.
- **Dependency:** The UI relies on Google Fonts (Outfit) and FontAwesome (for Icons), requiring an active internet connection to load these external assets. If offline, fallback system fonts will be utilized.

---

## 3. External Interface Requirements

### 3.1 User Interfaces
The user interface is designed with a "glassmorphism" aesthetic, featuring semi-transparent panels and blur effects. 
- **Main Display:** Centered panel prominently displaying the SVG Hangman scaffold and the word puzzle (blank placeholders for un-guessed letters).
- **Controls:** An on-screen interactive QWERTY/Alphabetical keyboard that disables keys once clicked.
- **Navigation:** A theme toggle button (moon/sun icon) at the top right, and a "Back" button to return to category selection.
- Responsiveness is guaranteed via CSS flexbox and media queries adjusting for screen widths under 768px.

### 3.2 Hardware Interfaces
The system supports interaction via:
- **Mouse / Touchpad / Touchscreen:** For interacting with on-screen buttons.
- **Physical Keyboard:** The system listens for `keyup` events to transparently map hardware keystrokes (A-Z) to the equivalent in-game guess.

### 3.3 Software Interfaces
Because the application runs entirely locally in the browser, it has no direct dependencies on external software interfaces, databases, or operating systems beyond standard browser APIs (e.g., standard DOM API, LocalStorage API for saving the frontend theme preference).

### 3.4 Communications Interfaces
This application does not transmit data over a network or rely on server-side communications protocols (HTTP/FTP), except for the initial retrieval of the site files and external font resources via standard HTTPS.

---

## 4. System Features

### 4.1 Play Game Session
#### 4.1.1 Description and Priority
**Priority: High.** The core functionality allowing a user to select a category, guess letters, and either win or lose a round of Hangman.

#### 4.1.2 Stimulus/Response Sequences
1. User clicks a category (e.g., "Animals"). **Response:** System loads a random word from the selected category array, resets hangman graphics, and renders the game screen layout.
2. User clicks the letter "A" or types "A" on the keyboard. **Response:** 
   - If "A" is in the word: the system reveals all instances of "A" in the blank spaces and highlights the key green.
   - If "A" is not in the word: the system draws one part of the Hangman figure, subtracts a life counter, and highlights the key red.
3. User guesses all letters successfully. **Response:** System triggers the "You Won!" modal dialog state.

#### 4.1.3 Functional Requirements
- **REQ-1:** The system shall maintain predefined lists of words categorized by genre (Animals, Things, Superheroes, Celebrities).
- **REQ-2:** The system shall restrict the user to a maximum of 6 incorrect guesses per round.
- **REQ-3:** The system shall progressively render an SVG figure corresponding to the number of incorrect guesses.
- **REQ-4:** The system shall permanently disable an on-screen keyboard letter button once it has been pressed during that round.
- **REQ-5:** The system shall gracefully handle multi-word strings by automatically revealing spaces visually without requiring user input.

### 4.2 Theme Toggling
#### 4.2.1 Description and Priority
**Priority: Medium.** Allows the user to toggle the visual aesthetic of the application between "Dark Mode" and "Light Mode."

#### 4.2.2 Stimulus/Response Sequences
1. User clicks the Moon/Sun icon on the top right navigational bar. **Response:** System instantly transitions CSS variables to swap color palettes overriding the default state and saves the preference to the browser's `localStorage` dictionary.

#### 4.2.3 Functional Requirements
- **REQ-6:** The system shall switch between dark and light CSS variable sets dynamically without requiring a page reload.
- **REQ-7:** The system shall persist the user's selected theme in the browser's `localStorage` to remember the preference for future sessions.

---

## 5. Other Nonfunctional Requirements

### 5.1 Performance Requirements
- Keystrokes and on-screen graphical clicks must reflect on the UI instantaneously (under 50ms latency) to ensure smooth gameplay behavior.
- The CSS animations and SVG transformations must run at 60fps on modern hardware.

### 5.2 Safety Requirements
- There are no safety hazards associated with this digital software product.

### 5.3 Security Requirements
- The application processes absolutely no Personal Identifiable Information (PII). No user authentication is required.

### 5.4 Software Quality Attributes
- **Usability:** The interface must be completely intuitive so that a user requires zero manual training to play the game.
- **Portability:** Must function across multiple desktop environments (Windows, macOS, Linux) and mobile OS environments (iOS, Android) implicitly by operating as a standard web page instance.
- **Reliability:** The core event listener logic must ensure that programmatic edge cases (like pressing non-alphabetic keys or re-pressing previously guessed keys) do not crash the game or result in unexpected UI state behavior.

### 5.5 Business Rules
- Only alphabet case-insensitive characters (A-Z) will increment the guess logic evaluation. Other keystrokes are completely ignored by the software event listener loop.

---

## 6. Other Requirements
N/A

---

## Appendix A: Glossary
- **SRS:** Software Requirements Specification
- **DOM:** Document Object Model - the interface that allows JavaScript to interact with HTML. 
- **SVG:** Scalable Vector Graphics - an XML-based graphic format.
- **Vanilla JS:** Plain JavaScript executed directly by the browser without any additional libraries or compilation frameworks.
- **Glassmorphism:** A UI design trend characterized by translucent backgrounds and background blurs.

## Appendix B: Analysis Models
N/A

## Appendix C: To Be Determined List
N/A
