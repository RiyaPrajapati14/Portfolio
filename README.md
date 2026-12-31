<div align="center">
  <img src="./public/rp.svg" width="56" height="56" alt="RP" />
  <h1>Riya Prajapati</h1>
  <p><strong>Full-stack developer · Machine learning enthusiast</strong><br />Nadiad, Gujarat, India</p>
  <p>
    <a href="#selected-projects">Selected projects</a> &nbsp; · &nbsp;
    <a href="#run-locally">Run locally</a> &nbsp; · &nbsp;
    <a href="#customize-the-portfolio">Customize</a> &nbsp; · &nbsp;
    <a href="https://www.linkedin.com/in/riya-prajapati-4babab379/">LinkedIn</a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./RiyaPortfolio-home-dark.png" />
  <img src="./RiyaPortfolio-home.png" width="100%" alt="Riya’s portfolio homepage with a smiling 3D retro computer, a mechanical keyboard, and a color picker." />
</picture>

<p align="center">
  <a href="./RiyaPortfolio-home.png">Light preview</a> &nbsp; / &nbsp;
  <a href="./RiyaPortfolio-home-dark.png">Dark preview</a>
</p>

I’m Riya, a mathematics graduate studying Information Technology at CHARUSAT. I build web apps that help people order custom gifts, explore housing data, and understand their spending. This portfolio brings seven of my projects together.

## Selected projects

| Project | What you can do | Built with |
| --- | --- | --- |
| [**EverAura Creations**](https://github.com/RiyaPrajapati14/EverAura-Creations) | Browse handmade gifts and upload references for a custom design. | React, Express, MongoDB |
| [**PropValue**](https://github.com/RiyaPrajapati14/PropValue) | Change a home’s location, size, or amenities to explore simulated prices based on synthetic data. | Python, XGBoost, JavaScript |
| [**FinFlow**](https://github.com/RiyaPrajapati14/Personal-Expense-Tracker) | Search transactions and compare monthly spending across categories. | Node.js, Express, MongoDB |

<details>
  <summary><strong>Explore four more projects</strong></summary>

- [Aura ATS](https://github.com/RiyaPrajapati14/ATSProject) compares a résumé with a job description and identifies missing skills.
- [LongDriveGo](https://github.com/RiyaPrajapati14/Long_Drive_GO) connects car reservations with pickup and return inspections.
- [GainzFit](https://github.com/RiyaPrajapati14/GainzFit) lets gym members request tours and personal training.
- [Titanic Survival Model](https://github.com/RiyaPrajapati14/TitanicModelTraining) explores passenger survival with logistic regression.

</details>

## Meet the little computer

I built the portfolio with **React, TypeScript, Three.js, and Vite**. The computer is assembled in code, down to the individual keycaps and the pixel heart on its side.

| Try this | What happens |
| --- | --- |
| Drag the computer or focus it and press the arrow keys | Rotate the model. Press <kbd>Home</kbd> to reset the view. |
| Click the computer or press <kbd>Enter</kbd> while it has focus | The screen flashes a pixel heart. |
| Pick a swatch or enter a hex color | The page, keyboard, lighting, and screen blend into the new color over 1.3 seconds. |
| Toggle the sun and moon | Switch between light and dark mode while keeping the chosen accent. |

The site remembers both preferences in the browser. It respects reduced motion and shows a [static render](./public/desktop.webp) when WebGL 2 is unavailable.

## Run locally

Use Node.js and npm. This project was tested with Node.js 24.

```bash
git clone https://github.com/RiyaPrajapati14/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio runs without API keys or a database.

### Check and build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Publish its contents at the root of a static host. The current asset paths assume the site is served from `/`.

## Customize the portfolio

| To change | Start here |
| --- | --- |
| Project order, descriptions, repository links, and contact details | [Portfolio data](./src/data/work.ts) |
| Featured card illustrations and the project list | [Projects section](./src/components/sections/ProjectsSection.tsx) |
| Introduction, education, and skills | [Home](./src/components/sections/HeroSection.tsx) · [About](./src/components/sections/AboutSection.tsx) · [Skills](./src/components/sections/SkillsSection.tsx) |
| Default cobalt accent `#1253d3`, transition duration, and swatches | [Theme settings](./src/theme.ts) · [Color picker](./src/components/ui/ThemePicker.tsx) |
| Computer geometry, materials, and controls | [3D model](./src/components/ui/model.ts) · [Scene controls](./src/components/ui/computer.ts) |

> [!TIP]
> The first three entries in the projects array get featured cards. When promoting a project, make sure its `art` value has a matching illustration in the `Preview` component.

---

<p align="center">
  <strong>Let’s talk</strong><br />
  <a href="mailto:riyamojidra0101@gmail.com">Email</a> &nbsp; · &nbsp;
  <a href="https://github.com/RiyaPrajapati14">GitHub</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/riya-prajapati-4babab379/">LinkedIn</a>
</p>