import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { BlogPostService } from '../services/blog-post.service';
import { BlogPost } from '../models/blog-post.model';
import { CategoryService } from '../../category/services/category.service';
import { Category } from '../../category/models/category.model';
import { UpdateBlogPost } from '../models/update-blog-post-model';

@Component({
  selector: 'app-edit-blogpost',
  templateUrl: './edit-blogpost.component.html',
  styleUrls: ['./edit-blogpost.component.css']
})
export class EditBlogpostComponent implements OnInit,OnDestroy {

  id : string | null = null;
  model?:BlogPost;
 
  routeSubscription?:Subscription | undefined;
  updateBlogPostSubscription?:Subscription | undefined;
  getBlogPostSubscription?:Subscription | undefined;
  
  categories$?: Observable<Category[]>;
  selectedCategories?: string[] = [];

 
  constructor(private route: ActivatedRoute,private blogPostService: BlogPostService,private categoryService: CategoryService,private router:Router) { }
 
  ngOnInit(): void 
  {

    this.categories$= this.categoryService.getAllCategories();

    this.routeSubscription = this .route.paramMap.subscribe(
      {
        next:(params)=>{
          this.id = params.get('id');

          //Get the blogpost details from the api using the id and populate the form fields with the data

          if(this.id)
          {
           this.getBlogPostSubscription = this.blogPostService.getBlogPostById(this.id).subscribe(
            {
                next:(response)=>{
                  this.model = response;
                  this.selectedCategories = response.categories.map(category => category.id);
              }
            });
          }
        }
      }
    );
  }
  
  onFormSubmit():void{
    //Convert this model object to UpdateBlogPost model and send it to the api to update the blogpost
    if(this.model && this.id)
    {
      const updateBlogPost: UpdateBlogPost = {
        title: this.model.title,
        shortDescription: this.model.shortDescription,
        content: this.model.content,
        featuredImageUrl: this.model.featuredImageUrl,
        urlHandle: this.model.urlHandle,
        author: this.model.author,
        publishedDate: this.model.publishedDate,
        isVisible: this.model.isVisible,
        categories: this.selectedCategories??[]
      };

    this.updateBlogPostSubscription = this.blogPostService.updateBlogPost(this.id,updateBlogPost).subscribe({
      //on successfull update navigate to the blogpost list page 
      next:(response)=>{
        alert("Blogpost updated successfully");
          this.router.navigateByUrl('/admin/blogposts');
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.updateBlogPostSubscription) {
      this.updateBlogPostSubscription.unsubscribe();
      
    }
    if (this.getBlogPostSubscription) {
        this.getBlogPostSubscription.unsubscribe();
    }
  }
}

