import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FAQItem } from "../../models/faq-item.model";

@Component({
  selector: "app-faq-accordion",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./faq-accordion.component.html",
  styleUrls: ["./faq-accordion.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqAccordionComponent {
  @Input() items: FAQItem[] = [];
  @Output() itemToggled = new EventEmitter<FAQItem>();

  toggle(item: FAQItem): void {
    item.expanded = !item.expanded;
    this.itemToggled.emit(item);
  }

  trackByQuestion(index: number, item: FAQItem): string {
    return item.question;
  }
}
