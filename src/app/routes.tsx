import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Work } from "./pages/Work";
import { About } from "./pages/About";
import { Project3 } from "./pages/Project3";
import { ProjectTouch } from "./pages/ProjectTouch";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Root,
      children: [
        { index: true, Component: Work },
        { path: "about", Component: About },
        { path: "project/3", Component: Project3 },
        { path: "project/touch", Component: ProjectTouch },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);
