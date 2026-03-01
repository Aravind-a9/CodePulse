import { Injectable } from '@angular/core';
import { AddBlogPost } from '../models/add-blog-post.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { BlogPost } from '../models/blog-post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogPostService {
  
  url='http://localhost:5189/api/BlogPost'; //http://localhost:5189/api/BlogPost

  constructor(private http:HttpClient) { }

  createBlogPost(data:AddBlogPost):Observable<BlogPost>{
    return this.http.post<BlogPost>(`${this.url}`,data);
  }

  getAllBlogPosts():Observable<BlogPost[]>
  {
    return this.http.get<BlogPost[]>(this.url)
  }
}
