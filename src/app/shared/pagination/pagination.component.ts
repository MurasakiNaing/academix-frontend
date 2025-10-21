import { Component, input, output } from '@angular/core';
import { PaginationResponse } from '../../core/models/output/response-dto';
import { IconsModule } from '../../icons/icons.module';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-pagination',
  imports: [IconsModule, NgClass],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent <T> {

  pagination = input.required<PaginationResponse<T>>();
  pageChanged = output<number>();

  getPaginationRange(): number[] {
    const currentPage = this.pagination().pageNo;
    const totalPages = this.pagination().totalPages;
    let range: number[] = [];
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);

    if(currentPage <= 3) {
      start = 1;
      end = Math.min(5, totalPages);
    }

    if(currentPage >= totalPages - 2) {
      end = totalPages;
      start = Math.max(totalPages - 4, 1);
    }

    for(let i = start; i <= end; i++) {
      range.push(i);
    }
    
    return range;
  }

  onPageChange(pageNo: number) {
    this.pageChanged.emit(pageNo - 1);
  }

  nextPage() {
    if(this.pagination().pageNo < this.pagination().totalPages - 1) {
      this.pageChanged.emit(this.pagination().pageNo + 1);
    }
  }

  previousPage() {
    if(this.pagination().pageNo > 0) {
      this.pageChanged.emit(this.pagination().pageNo - 1);
    }
  }

  firstPage() {
    if(this.pagination().pageNo > 0) {
      this.pageChanged.emit(0);
    }
  }

  lastPage() {
    if(this.pagination().pageNo < this.pagination().totalPages - 1) {
      this.pageChanged.emit(this.pagination().totalPages - 1);
    }
  }
}
