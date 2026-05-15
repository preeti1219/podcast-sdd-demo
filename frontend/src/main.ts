import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { provideAnimations } from "@angular/platform-browser/animations";
import { AppComponent } from "./app/app.component";
import { APP_ROUTES } from "./app/app.routes";

bootstrapApplication(AppComponent, {
  providers: [provideRouter(APP_ROUTES), provideAnimations()],
}).catch((err) => {
  try {
    console.error("BOOTSTRAP ERROR:", err && (err.message || err.toString()));
    if (err && err.stack) console.error(err.stack);
  } catch (e) {
    console.error("BOOTSTRAP ERROR (fallback):", err);
  }
});
