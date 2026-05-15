import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MockDataService } from "../../shared/services/mock-data.service";
import { FAQItem } from "../../shared/models/faq-item.model";
import { FaqAccordionComponent } from "../../shared/components/faq-accordion/faq-accordion.component";

@Component({
  selector: "app-faq-page",
  standalone: true,
  imports: [CommonModule, FaqAccordionComponent],
  templateUrl: "./faq-page.component.html",
  styleUrls: ["./faq-page.component.scss"]
})
export class FaqPageComponent implements OnInit {
  faqItems: FAQItem[] = [];

  constructor(private dataService: MockDataService) {}

  ngOnInit(): void {
    this.faqItems = this.dataService.getFaqs();
  }
}
