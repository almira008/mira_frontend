## Microservice-based blog

Hi, I'm Almira :) I decided to over-engineer my blog's codebase by separating the frontend and backend components. It's completely unnecessary by the way, but I just wanted to build a template where I can use both React using NextJS and Django using Django-rest-framework together. This is a simple bare-minimum code which can be used not just for a blog but for anything really. Feel free to fork, copy, whatever you like with the code. Anyhow, happy coding! :)


## How to use this package

I already added the .devcontainer folder inside the repo so that we can easily run it via vscode. Type Ctrl+Shift+p and select 'Reopen in Container' to run the package.

Next, create a file '.env.local' inside the frontend directory and save the following:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

This url points to the django's default url link. So in order for this to work, you have to run the blog_backend via python manage.py runserver.

To run the development server, type:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

**This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).
