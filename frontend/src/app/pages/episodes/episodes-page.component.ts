import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { EpisodeCardComponent } from "../../shared/components/episode-card/episode-card.component";
import { EpisodeModalComponent } from "../../shared/components/episode-modal/episode-modal.component";
import { MockDataService } from "../../shared/services/mock-data.service";
import { Episode } from "../../shared/models/episode.model";

@Component({
  selector: "app-episodes-page",
  standalone: true,
  imports: [CommonModule, EpisodeCardComponent, EpisodeModalComponent],
  templateUrl: "./episodes-page.component.html",
  styleUrls: ["./episodes-page.component.scss"]
})
export class EpisodesPageComponent implements OnInit {
  episodes: Episode[] = [];
  selectedEpisode: Episode | null = null;
  isModalOpen = false;

  constructor(private dataService: MockDataService) {}

  ngOnInit(): void {
    this.episodes = this.dataService.getEpisodes();
  }

  openEpisode(episode: Episode): void {
    this.selectedEpisode = episode;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedEpisode = null;
  }

  trackByEpisode(index: number, episode: Episode): string {
    return episode.id;
  }
}
