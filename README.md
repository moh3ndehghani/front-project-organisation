# Nuxt student directory examples

Each of the six applications under `folder-structure` implements the same student directory with Nuxt, Pinia, and shadcn-vue. Every application has its own source, mock API, and JSON data. The npm workspace installs dependencies once for all six.

## Run an example

Use Node.js 24 LTS or later. From the project root, run:

```sh
npm ci
npm run dev -w layer-based-mvc
```

Open the local address printed by Nuxt. Sign in with **demo@example.com** and **demo-students**. To compare two versions side by side, run another example on a different port, such as `npm run dev -w layer-based-mvvm -- --port 3001`.

| Folder | Workspace names | Where to start reading |
| --- | --- | --- |
| `layer-based` | `layer-based-mvc`, `layer-based-mvvm` | Top-level folders for views, models, services, and controllers or view models |
| `feature-based` | `feature-based-mvc`, `feature-based-mvvm` | `app/features/auth` and `app/features/students` group files by feature |
| `feature-slice-design` | `feature-slice-design-mvc`, `feature-slice-design-mvvm` | Nuxt pages compose widgets that use features, entities, and shared UI |

In each MVC example, Nuxt pages mount screen controllers such as `DirectoryController.vue`. Each controller selects a view, passes it the data to display, and handles its events. Views own local form inputs and emit actions. MVVM examples expose reactive screen state and actions through composables including `useLogin`, `useDirectory`, and `useProfile`. Nuxt routes and layouts live in their conventional locations in every example.

Layer-based apps keep the Pinia session store in `app/stores/`. Each feature in the feature-based and Feature-Sliced apps owns a `stores/` directory. In Feature-Sliced apps, the session store lives in `entities/session/stores/` so sign-in, route middleware, and the main layout can share the authenticated user. The sign-in and manage-student features own their respective request state.

Models live with their owners. Feature-based apps keep auth and student types in their feature’s `model/` folder. Feature-Sliced apps keep them in the session and student entities. Layer-based apps group them under `app/models/auth/` and `app/models/students/`. Reserve `app/shared/models/` for models owned jointly by independent features. Reusable UI and helpers live in `app/shared/components/` and `app/shared/lib/`.

## Try the flow

1. Sign in. The mock login endpoint sets a session cookie, then the app requests `GET /info` and stores your profile in Pinia.
2. Open **Students**. Search by name or email, filter by class, and page through six cards at a time.
3. Use **Add student**, **Edit**, or **Remove** to change the directory.
4. Open a student’s card to visit `/students/<student-id>`. The detail page shows up to three randomly selected students from the same class using the same card and controls as the directory.

Each application loads its seed data from `server/mock/db.json` and saves changes to its own `.data/students.json`. To restore the original students, stop that app and remove its `.data/students.json`. Mock sessions expire when the app server restarts.

Run `npm run build --workspaces` to build every application or `npm run typecheck --workspaces` to check their types.

UI components use the [shadcn-vue New York registry](https://www.shadcn-vue.com/docs/installation/nuxt), with styling and composition adapted for the directory.
