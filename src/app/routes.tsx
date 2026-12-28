import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";
import EpisodeDetailPage from "./EpisodeDetailPage";
import EpisodesPage from "./EpisodesPage";
import MyPage from "./MyPage";
import TicketsPage from "./TicketsPage";
import WhereToWatchPage from "./WhereToWatchPage";

function Root() {
  return (
    <>
      <Outlet />
      {/* New pages open at the top; Back returns to where you were */}
      <ScrollRestoration />
    </>
  );
}

export const router = createBrowserRouter(
  [
    {
      element: <Root />,
      children: [
        {
          path: "/",
          element: <MyPage />,
        },
        {
          path: "/episodes",
          element: <EpisodesPage />,
        },
        {
          path: "/episodes/:episodeNumber",
          element: <EpisodeDetailPage />,
        },
        {
          path: "/where-to-watch",
          element: <WhereToWatchPage />,
        },
        {
          path: "/tickets",
          element: <TicketsPage />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
