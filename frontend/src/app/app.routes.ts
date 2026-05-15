import { Routes } from "@angular/router";
import { LandingPageComponent } from "./pages/landing/landing-page.component";
import { EpisodesPageComponent } from "./pages/episodes/episodes-page.component";
import { AboutPageComponent } from "./pages/about/about-page.component";
import { FaqPageComponent } from "./pages/faq/faq-page.component";

export const APP_ROUTES: Routes = [
  { path: "", component: LandingPageComponent },
  { path: "episodes", component: EpisodesPageComponent },
  { path: "about", component: AboutPageComponent },
  { path: "faq", component: FaqPageComponent },
  { path: "**", redirectTo: "" }
];
