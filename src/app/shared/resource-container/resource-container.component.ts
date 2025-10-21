import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, input, output } from '@angular/core';
import { Dropdown } from 'flowbite';
import { RouterLink } from '@angular/router';
import { IconsModule } from '../../icons/icons.module';
import { MaterialPreviewDto } from '../../core/models/output/response-dto';
import { ResourceDeteleOutput } from '../../core/models/output/dto';

@Component({
  selector: 'app-resource-container',
  imports: [IconsModule, DatePipe, RouterLink],
  templateUrl: './resource-container.component.html',
  styleUrl: './resource-container.component.css'
})
export class ResourceContainerComponent implements AfterViewInit {
  
  role = input.required<'teacher' | 'student'>();
  material = input.required<MaterialPreviewDto>();

  resourceDeleteOutput = output<ResourceDeteleOutput>();

  dropdown!: Dropdown;

  ngAfterViewInit(): void {
    const dropdownEl = document.getElementById(`actionDropdown${this.material().id}`);
    const triggerEl = document.getElementById(`dropdownBtn${this.material().id}`);

    if (dropdownEl && triggerEl) {
      this.dropdown = new Dropdown(dropdownEl, triggerEl);
    }
  }
  
  toggleDropdown() {
    const dropdown = document.getElementById('actionDropdown');
    dropdown?.classList.toggle('hidden')
  }

  delete() {
    this.dropdown.hide();
    this.resourceDeleteOutput.emit({
      type: this.material().type,
      id: this.material().id
    })
  }

}
