# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Registration email (EmailJS)

The registration form sends its details to the configured EmailJS template. To enable it:

1. In the EmailJS dashboard, create or select your email service and auto-reply template.
2. Set the auto-reply template's **To Email** to `{{email}}` so the confirmation reaches the registrant. Set **Reply To** to your tutoring inbox, and set **BCC** to that inbox if you also want a copy of each confirmation. Include the template variables listed below in the template content where you want the submitted details to appear.
3. Copy `.env.example` to `.env.local` and set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS dashboard.
4. Restart the Vite dev server after changing environment variables.
5. In EmailJS, restrict allowed origins to your website domains and configure the service's sending limits.

Template variables sent by the form: `registrant_type`, `name`, `email`, `phone`, `country`, `time_zone`, `level`, `subjects`, `other_subject`, `preferred_schedule`, and `message`. Keep the EmailJS template's **Reply To** setting pointed at your tutoring inbox so student replies reach you.

Vite exposes `VITE_` variables in the browser bundle. Only use the EmailJS **public key** here; never put an EmailJS private key or email-provider password in frontend environment variables. A separate notification template or EmailJS workflow is only needed if you want a distinct submission notification for the tutor.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
