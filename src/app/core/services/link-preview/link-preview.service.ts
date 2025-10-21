import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PreviewLinkDto } from '../../models/output/dto';

@Injectable({
  providedIn: 'root'
})
export class LinkPreviewService {

  constructor(private http: HttpClient) { }

  fetchPreview(url: string) {
    const apiKey = '880679d6d887d456c3fa35f57e75e6bd';
    return this.http.get<PreviewLinkDto>(`https://api.linkpreview.net/?key=${apiKey}&q=${encodeURIComponent(url)}`)
  }
}
