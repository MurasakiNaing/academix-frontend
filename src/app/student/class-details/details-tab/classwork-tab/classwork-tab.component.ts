import { Component, input, OnInit, signal } from '@angular/core';
import { TopicDto, TopicGroupDto } from '../../../../core/models/output/response-dto';
import { TopicService } from '../../../../core/services/topic/topic.service';
import { ResourceContainerComponent } from '../../../../shared/resource-container/resource-container.component';
import { ResourceService } from '../../../../core/services/resource/resource.service';

@Component({
  selector: 'app-classwork-tab',
  imports: [ResourceContainerComponent],
  templateUrl: './classwork-tab.component.html',
  styleUrl: './classwork-tab.component.css'
})
export class ClassworkTabComponent implements OnInit {
  
  classId = input.required<number>();
  subjectCode = input.required<string>();
  topics = signal<TopicDto[]>([]);
  materials = signal<TopicGroupDto[]>([]);
  
  constructor(private topicService: TopicService, private resourceService: ResourceService) {}

  ngOnInit(): void {
    this.loadTopics();
    this.loadClassworks();
  }

  private loadTopics() {
    this.topicService.getTopics('student', this.classId(), this.subjectCode()).subscribe({
      next: (res) => {
        this.topics.set(res);
      },
      error: (res) => console.log(`Error fetching topics: ${res.error}`)
      
    })
  }

  private loadClassworks() {
    this.resourceService.getMaterials(this.classId(), this.subjectCode()).subscribe({
      next: (res) => {
        this.materials.set(res);
      },
      error: (res) => console.log(`Error fetching classworks: ${res.error}`)
      
    })
  }


}
