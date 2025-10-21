import { NgIf, NgTemplateOutlet } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, input, signal, TemplateRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { register } from 'swiper/element/bundle';

register();
@Component({
  selector: 'app-carousel',
  imports: [NgTemplateOutlet, NgIf],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent <T> {

  title = input.required<string>();
  carouselItems = input.required<T[]>();
  itemTemplate = input<TemplateRef<any>>();

  breakpoints = {
    0: { slidesPerView: 1, spaceBetween: 10 },
    768: { slidesPerView: 2, spaceBetween: 10 },
    1024: { slidesPerView: 3, spaceBetween: 10 }
  };

  @ViewChild('swiperContainer')
  swiperContainer!: ElementRef;

  ngAfterViewInit() {
    (this.swiperContainer.nativeElement as any).initialize();
  }
}
