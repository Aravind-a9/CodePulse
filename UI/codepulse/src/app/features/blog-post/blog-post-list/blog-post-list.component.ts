import { Component, OnInit } from '@angular/core';
import { BlogPostService } from '../services/blog-post.service';
import { Observable } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';

@Component({
  selector: 'app-blog-post-list',
  templateUrl: './blog-post-list.component.html',
  styleUrls: ['./blog-post-list.component.css']
})
export class BlogPostListComponent implements OnInit {
  
  blogPost$?:Observable<BlogPost[]>;

  constructor(private blogPostService:BlogPostService)
  {

  }
  
  ngOnInit(): void {
    //get all blogposts from api
    this.blogPost$ = this.blogPostService.getAllBlogPosts();
   console.log(this.blogPost$)
  }

}
