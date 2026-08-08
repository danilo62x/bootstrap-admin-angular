import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import {
  createAngularTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
} from '@tanstack/angular-table';
import { IconComponent } from './icon-base.component';

/**
 * Column config for the generic DataTable. `format` returns plain text;
 * `html` returns trusted markup (e.g. a status badge) rendered via innerHTML.
 */
export interface DataColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  format?: (value: any, row: T) => string;
  html?: (row: T) => string;
}

/**
 * Generic data table powered by @tanstack/angular-table (sorting, global
 * filter, client pagination), styled with the template's theme tokens.
 */
@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslocoModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .dt-sort-btn { background: transparent; border: 0; }
      .dt-row:hover { background: var(--tx-border-subtle); }
      .dt-search-input { padding: .5rem .75rem .5rem 2.25rem; background: transparent; }
      .dt-search-icon { top: 50%; left: .75rem; transform: translateY(-50%); pointer-events: none; }
    `,
  ],
  template: `
    <div class="surface-card overflow-hidden rounded-3 border border-themed">
      @if (searchable()) {
        <div class="d-flex align-items-center gap-2 border-bottom border-themed p-3">
          <div class="position-relative w-100" style="max-width:20rem">
            <span class="dt-search-icon position-absolute text-muted-tx">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [ngModel]="globalFilter()"
              (ngModelChange)="globalFilter.set($event)"
              [placeholder]="'common.search' | transloco"
              class="dt-search-input focus-ring form-control"
            />
          </div>
        </div>
      }

      <div class="table-responsive">
        <table class="table align-middle small mb-0 text-body">
          <thead>
            @for (hg of table.getHeaderGroups(); track hg.id) {
              <tr class="border-bottom border-themed">
                @for (header of hg.headers; track header.id) {
                  <th class="px-4 py-3 fw-medium text-muted-tx">
                    <button
                      type="button"
                      class="dt-sort-btn d-flex align-items-center gap-1 text-muted-tx"
                      [style.cursor]="header.column.getCanSort() ? 'pointer' : 'default'"
                      (click)="header.column.getToggleSortingHandler()?.($event)"
                    >
                      {{ columnByid(header.column.id)?.header }}
                      @if (header.column.getIsSorted() === 'asc') {
                        <app-icon name="arrow-up" [size]="14" />
                      } @else if (header.column.getIsSorted() === 'desc') {
                        <app-icon name="arrow-down" [size]="14" />
                      }
                    </button>
                  </th>
                }
              </tr>
            }
          </thead>
          <tbody>
            @if (table.getRowModel().rows.length === 0) {
              <tr>
                <td [attr.colspan]="columns().length" class="px-4 py-5 text-center text-muted-tx">
                  {{ 'common.noResults' | transloco }}
                </td>
              </tr>
            }
            @for (row of table.getRowModel().rows; track row.id) {
              <tr class="dt-row border-bottom border-themed">
                @for (cell of row.getVisibleCells(); track cell.id) {
                  <td
                    class="px-4 py-3 text-body"
                    [class.text-end]="columnByid(cell.column.id)?.align === 'right'"
                    [class.text-center]="columnByid(cell.column.id)?.align === 'center'"
                  >
                    @let col = columnByid(cell.column.id);
                    @if (col?.html) {
                      <span [innerHTML]="col!.html!(row.original)"></span>
                    } @else if (col?.format) {
                      {{ col!.format!(cell.getValue(), row.original) }}
                    } @else {
                      {{ cell.getValue() }}
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 border-top border-themed p-3 small text-muted-tx">
        <span>
          {{ table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1 }}–{{
            min(
              (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
              table.getFilteredRowModel().rows.length
            )
          }}
          / {{ table.getFilteredRowModel().rows.length }}
        </span>
        <div class="d-flex align-items-center gap-1">
          <button
            type="button"
            class="btn btn-sm btn-outline-secondary"
            [disabled]="!table.getCanPreviousPage()"
            (click)="table.previousPage()"
          >
            {{ 'common.previous' | transloco }}
          </button>
          <button
            type="button"
            class="btn btn-sm btn-outline-secondary"
            [disabled]="!table.getCanNextPage()"
            (click)="table.nextPage()"
          >
            {{ 'common.next' | transloco }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class DataTableComponent<T> {
  readonly columns = input.required<DataColumn<T>[]>();
  readonly data = input.required<T[]>();
  readonly pageSize = input(10);
  readonly searchable = input(true);

  protected globalFilter = signal('');
  private sorting = signal<SortingState>([]);

  protected min = Math.min;
  protected columnByid = (id: string) => this.columns().find((c) => c.key === id);

  private columnDefs = computed<ColumnDef<T, any>[]>(() =>
    this.columns().map((c) => ({
      id: c.key,
      accessorKey: c.key,
      header: c.header,
      enableSorting: c.sortable !== false,
    }))
  );

  protected table = createAngularTable(() => ({
    data: this.data(),
    columns: this.columnDefs(),
    state: { sorting: this.sorting(), globalFilter: this.globalFilter() },
    onSortingChange: (updater) =>
      this.sorting.set(typeof updater === 'function' ? updater(this.sorting()) : updater),
    onGlobalFilterChange: (updater) =>
      this.globalFilter.set(typeof updater === 'function' ? updater(this.globalFilter()) : updater),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: this.pageSize() } },
  }));
}
