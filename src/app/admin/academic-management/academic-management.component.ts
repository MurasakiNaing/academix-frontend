import { Component } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { CardTemplateComponent } from './card-template/card-template.component';

@Component({
  selector: 'app-academic-management',
  imports: [IconsModule, CardTemplateComponent],
  templateUrl: './academic-management.component.html',
  styleUrl: './academic-management.component.css'
})
export class AcademicManagementComponent {

}
