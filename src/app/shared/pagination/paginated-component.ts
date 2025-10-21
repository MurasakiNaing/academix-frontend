import { effect, signal } from "@angular/core";
import { PaginationResponse } from "../../core/models/output/response-dto";

export abstract class PaginatedComponent<T> {
    
    pageResults = signal<PaginationResponse<T>>({} as PaginationResponse<T>)
    pageSize = signal<number>(10);
    pageNo = signal<number>(0);

    constructor() {
        effect(() => {
          this.loadData(this.pageNo(), this.pageSize());
        })
    }

    onPageSizeChange(event: Event) {
        const target = event.target as HTMLSelectElement;
        this.pageSize.set(Number(target.value));
        this.pageNo.set(0);
    }

    handleOnPageChange(page: number) {
        if(this.pageResults().pageNo !== page) {
          this.pageNo.set(page);
        }
    }

    abstract fetchData(pageNo: number, pageSize: number): void;

    private loadData(pageNo: number, size: number) {
        this.fetchData(pageNo, size);
    }
}