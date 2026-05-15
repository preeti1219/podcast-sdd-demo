import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MockDataService } from "../../shared/services/mock-data.service";
import { HostProfile } from "../../shared/models/host-profile.model";

@Component({
  selector: "app-about-page",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./about-page.component.html",
  styleUrls: ["./about-page.component.scss"]
})
export class AboutPageComponent implements OnInit {
  hostProfile?: HostProfile;

  constructor(private dataService: MockDataService) {}

  ngOnInit(): void {
    this.hostProfile = this.dataService.getHostProfile();
  }
}
