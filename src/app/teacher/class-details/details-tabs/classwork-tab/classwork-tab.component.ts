import { AfterViewInit, Component, input, OnInit, output, signal, ViewChild } from '@angular/core';
import { IconsModule } from '../../../../icons/icons.module';
import { ReactiveFormsModule } from '@angular/forms';
import { Dropdown } from 'flowbite';
import { TopicDto, TopicGroupDto } from '../../../../core/models/output/response-dto';
import { AddResourceModalComponent } from './add-resource-modal/add-resource-modal.component';
import { CreateTopicModalComponent } from './create-topic-modal/create-topic-modal.component';
import { TopicService } from '../../../../core/services/topic/topic.service';
import { ResourceService } from '../../../../core/services/resource/resource.service';
import { ResourceDeteleOutput } from '../../../../core/models/output/dto';
import { ResourceContainerComponent } from '../../../../shared/resource-container/resource-container.component';

@Component({
  selector: 'app-classwork-tab',
  imports: [IconsModule, ReactiveFormsModule, ResourceContainerComponent, AddResourceModalComponent, CreateTopicModalComponent],
  templateUrl: './classwork-tab.component.html',
  styleUrl: './classwork-tab.component.css'
})
export class ClassworkTabComponent implements AfterViewInit, OnInit {

  @ViewChild('materialModal') addResourceComponent!: AddResourceModalComponent;
  @ViewChild('assignmentModal') addAssignmentComponent!: AddResourceModalComponent;
  @ViewChild('createTopicModal') createTopicModal!: CreateTopicModalComponent;

  // Inputs
  classId = input.required<number>();
  subjectCode = input.required<string>();
  materials = signal<TopicGroupDto[]>([]);
  topics = signal<TopicDto[]>([]);

  constructor(private topicService: TopicService, private resourceService: ResourceService) {}
  
  ngOnInit(): void {
    this.loadTopics();
    this.loadClassworks();
  }
  
  ngAfterViewInit(): void {
    const dropdownEl = document.getElementById('dropdown');
    const triggerEl = document.getElementById('dropdownButton');
    if (dropdownEl && triggerEl) {
      new Dropdown(dropdownEl, triggerEl);
    }
  }

  toggleDropdown() {
    const dropdown = document.getElementById('dropdown');
    dropdown?.classList.toggle('hidden')
  }

  dropDownItemClicked(type: string) {
    if(type === 'material') {
      this.addResourceComponent.openModal()
    } else if(type === 'assignment') {
      this.addAssignmentComponent.openModal()
    } else {
      this.createTopicModal.openModal();
    }
  }

  handleResourceAdded() {
    this.loadClassworks();
  }

  handleTopicAdded() {
    this.loadTopics();
  }

  handleResourceDelete(event: ResourceDeteleOutput) {
    this.resourceService.deleteMaterial(event.id, event.type).subscribe({
      next: (res) => {
        console.log(res.message);
        this.loadClassworks();
      },
      error: (res) => console.log(`Error deleting: ${res}`)
      
    });
  }

  filterTopic(event: any) {
    console.log(event.target.value);
    this.loadClassworks(event.target.value)
  }

  private loadTopics() {
    this.topicService.getTopics('teacher', this.classId(), this.subjectCode()).subscribe({
      next: (res) => {
        console.log(res);
        
        this.topics.set(res);
      },
      error: (res) => console.log(`Error fetching response: ${res.error.message}`)
    })
  }

  private loadClassworks(topicId?: number) {
    this.resourceService.getMaterials(this.classId(), this.subjectCode(), topicId).subscribe({
      next: (res) => {
        this.materials.set(res);
      },
      error: (res) => {
        console.log(`Error loading classwork: ${res.message.error}`);
      }
    })
  }

}