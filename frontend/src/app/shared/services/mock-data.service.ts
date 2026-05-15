import { Injectable } from "@angular/core";
import { Episode } from "../models/episode.model";
import { FAQItem } from "../models/faq-item.model";
import { HostProfile } from "../models/host-profile.model";
import { EPISODES } from "../../data/episodes";
import { FAQ_ITEMS } from "../../data/faqs";
import { HOST_PROFILE } from "../../data/host";

@Injectable({
  providedIn: "root"
})
export class MockDataService {
  getEpisodes(): Episode[] {
    return EPISODES;
  }

  getFeaturedEpisode(): Episode | undefined {
    return EPISODES.find(episode => episode.featured);
  }

  getRecommendedEpisodes(): Episode[] {
    return EPISODES.filter(episode => episode.recommended);
  }


  getFaqs(): FAQItem[] {
    return FAQ_ITEMS;
  }

  getHostProfile(): HostProfile {
    return HOST_PROFILE;
  }
}
