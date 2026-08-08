import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

/**
 * Drag-and-drop file upload (native HTML5), themed to the template,
 * with an inline list + remove.
 */
@Component({
  selector: 'app-file-dropzone',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .dz { border: 2px dashed var(--tx-border); transition: all .15s; }
      .dz.active { border-color: var(--color-brand-500); background: var(--color-brand-25); }
      .dz:not(.active):hover { border-color: var(--color-brand-300); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-3">
      <label
        class="dz d-flex flex-column align-items-center justify-content-center gap-2 rounded-3 p-5 text-center"
        [class.active]="dragging()"
        style="cursor:pointer"
        (dragover)="$event.preventDefault(); dragging.set(true)"
        (dragleave)="$event.preventDefault(); dragging.set(false)"
        (drop)="onDrop($event)"
      >
        <input type="file" class="d-none" [accept]="accept()" multiple (change)="onPick($event)" />
        <span class="text-brand"><app-icon name="download" [size]="28" [strokeWidth]="1.6" /></span>
        <p class="small fw-medium text-heading mb-0">
          {{ dragging() ? 'Solte os arquivos aqui' : 'Arraste arquivos ou clique para enviar' }}
        </p>
        <p class="small text-muted-tx mb-0">Até {{ maxFiles() }} arquivos</p>
      </label>

      @if (files().length) {
        <ul class="d-flex flex-column gap-2 list-unstyled mb-0">
          @for (file of files(); track file.name + file.size) {
            <li class="surface-card d-flex align-items-center justify-content-between gap-3 rounded-3 border border-themed px-3 py-2">
              <div class="d-flex min-w-0 align-items-center gap-2">
                <span class="text-muted-tx"><app-icon name="package" [size]="16" /></span>
                <span class="text-truncate small text-body">{{ file.name }}</span>
                <span class="flex-shrink-0 small text-muted-tx">{{ formatSize(file.size) }}</span>
              </div>
              <button type="button" class="btn btn-link p-0 text-muted-tx" aria-label="Remover" (click)="remove(file)">
                <app-icon name="x" [size]="16" />
              </button>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class FileDropzoneComponent {
  readonly accept = input<string>('');
  readonly maxFiles = input(5);
  readonly filesChange = output<File[]>();

  protected files = signal<File[]>([]);
  protected dragging = signal(false);

  private add(list: FileList | null) {
    if (!list) return;
    const next = [...this.files(), ...Array.from(list)].slice(0, this.maxFiles());
    this.files.set(next);
    this.filesChange.emit(next);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragging.set(false);
    this.add(e.dataTransfer?.files ?? null);
  }

  onPick(e: Event) {
    this.add((e.target as HTMLInputElement).files);
  }

  remove(file: File) {
    const next = this.files().filter((f) => f !== file);
    this.files.set(next);
    this.filesChange.emit(next);
  }

  formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }
}
