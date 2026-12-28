import { inject } from "@angular/core";
import { Router, Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: ({ queryParams, fragment }) => inject(Router).createUrlTree(
      ['/sports'], { queryParams, fragment: fragment ?? undefined },
    ),
  },
  {
    path: "home",
    pathMatch: "full",
    redirectTo: ({ queryParams, fragment }) => inject(Router).createUrlTree(
      ['/sports'], { queryParams, fragment: fragment ?? undefined },
    ),
  },
  {
    path: "sports",
    loadComponent: () =>
      import("./sports/sports.component").then((m) => m.SportsComponent),
    data: {
      animation: "SportsPage",
      order: 1,
    },
  },
  {
    path: "history",
    loadChildren: () =>
      import("./history/history.routes").then((m) => m.HISTORY_ROUTES),
    data: { animation: "HistoryPage", order: 2 },
  },
  {
    path: "games/asian-games-2026",
    loadComponent: () => import("./games/asian-games-2026-hub.component").then((m) => m.AsianGames2026HubComponent),
    data: { animation: "AsianGamesHubPage", order: 3, transitionType: "bottom-to-top" },
  },
  {
    path: "games/commonwealth-games-2026",
    redirectTo: "cwg-2026/schedule",
    pathMatch: "full",
  },
  {
    path: "cwg-2026",
    loadComponent: () =>
      import("./games/cwg-2026-shell.component").then(
        (m) => m.Cwg2026ShellComponent,
      ),
    data: {
      animation: "GamesHubPage",
      order: 3,
      transitionType: "bottom-to-top",
    },
    children: [
      {
        path: "",
        loadComponent: () =>
          import("./games/cwg-2026-home.component").then(
            (m) => m.Cwg2026HomeComponent,
          ),
      },
      {
        path: "schedule",
        loadComponent: () =>
          import("./games/cwg-2026-hub.component").then(
            (m) => m.Cwg2026HubComponent,
          ),
      },
      {
        path: "athletes",
        loadComponent: () =>
          import("./games/cwg-2026-athletes.component").then(
            (m) => m.Cwg2026AthletesComponent,
          ),
      },
    ],
  },
  {
    path: "calendar/:slug",
    loadComponent: () =>
      import("./calendar/calendar-detail.component").then(
        (m) => m.CalendarDetailComponent,
      ),
    data: {
      animation: "CalendarDetailPage",
      order: 3,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "calendar",
    loadComponent: () =>
      import("./calendar/calendar.component").then((m) => m.CalendarComponent),
    data: {
      animation: "CalendarPage",
      order: 3,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "athletes",
    loadComponent: () =>
      import("./athletes/athletes.component").then((m) => m.AthletesComponent),
    data: {
      animation: "AthletesPage",
      order: 4,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "originals",
    loadComponent: () =>
      import("./originals/originals.component").then(
        (m) => m.OriginalsComponent,
      ),
    data: {
      animation: "OriginalsPage",
      order: 5,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "awards-2026",
    loadComponent: () =>
      import("./awards-2026/awards-2026.component").then(
        (m) => m.Awards2026Component,
      ),
    data: {
      animation: "Awards2026Page",
      order: 8,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "stories",
    loadChildren: () =>
      import("./stories/stories.routes").then((m) => m.STORIES_ROUTES),
    data: {
      animation: "StoriesPage",
      order: 6,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "sport/:sportname",
    redirectTo: "history/sport/:sportname",
  },
  {
    path: "shop",
    loadChildren: () => import("./shop/shop.routes").then((m) => m.SHOP_ROUTES),
    data: {
      animation: "ShopPage",
      order: 7,
      transitionType: "bottom-to-top",
    },
  },
  {
    path: "internal-error",
    loadComponent: () =>
      import("./server-error/server-error.component").then(
        (m) => m.ServerErrorComponent,
      ),
    data: { animation: "InternalErrorPage", order: 10 },
  },
  {
    path: "**",
    loadComponent: () =>
      import("./pagenotfound/pagenotfound.component").then(
        (m) => m.PagenotfoundComponent,
      ),
    data: { animation: "NotFoundPage", order: 11 },
  },
];
