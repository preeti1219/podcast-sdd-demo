import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Episode } from "../../models/episode.model";

@Component({
  selector: "app-episode-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./episode-card.component.html",
  styleUrls: ["./episode-card.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EpisodeCardComponent {
  @Input() episode!: Episode;
  @Output() selected = new EventEmitter<Episode>();

  selectEpisode(): void {
    this.selected.emit(this.episode);
  }
}
