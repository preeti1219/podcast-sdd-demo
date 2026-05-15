import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FeatureCardComponent } from "../../shared/components/feature-card/feature-card.component";
import { EpisodeCardComponent } from "../../shared/components/episode-card/episode-card.component";
import { MockDataService } from "../../shared/services/mock-data.service";
import { Episode } from "../../shared/models/episode.model";

@Component({
  selector: "app-landing-page",
  standalone: true,
  imports: [CommonModule, FeatureCardComponent, EpisodeCardComponent],
  templateUrl: "./landing-page.component.html",
  styleUrls: ["./landing-page.component.scss"]
})
export class LandingPageComponent implements OnInit {
  featuredEpisode?: Episode;
  recommendedEpisodes: Episode[] = [];


  constructor(private dataService: MockDataService) {}

  ngOnInit(): void {
    this.featuredEpisode = this.dataService.getFeaturedEpisode();
    this.recommendedEpisodes = this.dataService.getRecommendedEpisodes();
  }

  onRecommendedSelected(episode: Episode): void {
    console.log("Recommended episode selected:", episode.title);
  }
}
