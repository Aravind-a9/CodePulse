import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CategoryService } from '../services/category.service';
import { Category } from '../models/category.model';
import { UpdateCategoryRequest } from '../models/update-category-request.model';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  styleUrls: ['./edit-category.component.css']
})
export class EditCategoryComponent implements OnInit,OnDestroy {

  id:string | null =null;
  paramsubscription? : Subscription ;
  editCategorySubscription? : Subscription ;
  category?:Category;


  constructor(private route:ActivatedRoute,private categoryservice:CategoryService,private router:Router){

  }

  ngOnDestroy(): void {
    this.paramsubscription?.unsubscribe();
    this.editCategorySubscription?.unsubscribe();
  }

  ngOnInit(): void {
    this.paramsubscription = this.route.paramMap.subscribe({
      next:(params)=>{
        this.id = params.get('id')
        
        //get the category by id from api
        if(this.id)
        {
          this.categoryservice.getCategoryById(this.id).subscribe({
            next:(response)=>{
              this.category=response;
            }
          });
        }
      }
    })
  }

  onFormSubmit():void{

   const updateCategoruRequest: UpdateCategoryRequest={
    name:this.category?.name??'',
    urlHandle:this.category?.urlHandle??''
   };

   //Pass this object to api
    if(this.id)
    {
      this.editCategorySubscription = this.categoryservice.updateCategory(this.id,updateCategoruRequest).subscribe({
        next:(response)=>{//on successfull deletion it navigates to admin/categories page
          this.router.navigateByUrl('/admin/categories')
        }
      })
    } 
  }

  onDelete():void{
    if(this.id)
    {
      this.categoryservice.deleteCategory(this.id)
      .subscribe({//on successfull deletion it navigates to admin/categories page
        next:(response)=>{
          this.router.navigateByUrl('admin/categories');
        }
      })
    }
  }

}
