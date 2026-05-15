import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  ChangeDetectionStrategy
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Episode } from "../../models/episode.model";

@Component({
  selector: "app-episode-modal",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./episode-modal.component.html",
  styleUrls: ["./episode-modal.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EpisodeModalComponent implements AfterViewInit {
  @Input() episode: Episode | null = null;
  @Input() isOpen = false;
  @Output() closed = new EventEmitter<void>();
  @ViewChild("closeButton") closeButton?: ElementRef<HTMLButtonElement>;

  ngAfterViewInit(): void {
    if (this.isOpen && this.closeButton) {
      this.closeButton.nativeElement.focus();
    }
  }

  closeModal(): void {
    this.closed.emit();
  }

  onBackdropClick(): void {
    this.closed.emit();
  }
}
