import { Component, input } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-template',
  imports: [IconsModule, RouterLink],
  templateUrl: './card-template.component.html',
  styleUrl: './card-template.component.css'
})
export class CardTemplateComponent {

  title = input.required<String>();
  listTitle = input.required<String>();
  description = input.required<String>();
  icon = input<String>();
}
