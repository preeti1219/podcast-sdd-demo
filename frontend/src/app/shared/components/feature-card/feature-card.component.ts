import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-feature-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./feature-card.component.html",
  styleUrls: ["./feature-card.component.scss"]
})
export class FeatureCardComponent {
  @Input() title = "";
  @Input() subtitle = "";
  @Input() description = "";
  @Input() buttonLabel = "";
}
