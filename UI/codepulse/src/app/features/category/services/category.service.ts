import { Injectable } from '@angular/core';
import { AddCategoryRequest } from '../models/add-category-request.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Category } from '../models/category.model';
import { environment } from '../../../../environments/environment';
import { UpdateCategoryRequest } from '../models/update-category-request.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  url='http://localhost:5189';

  constructor(private http: HttpClient) { }

  addCategory(model:AddCategoryRequest):Observable<void>{

    return this.http.post<void>(`${this.url}/api/Categories`,model);
  }

  getAllCategories():Observable<Category[]>{
    return this.http.get<Category[]>(`${this.url}/api/Categories`);
  }

  getCategoryById(id:string):Observable<Category>{
    return this.http.get<Category>(`${this.url}/api/Categories/${id}`);
  }

  updateCategory(id:string,updateCategoruRequest:UpdateCategoryRequest):Observable<Category>
  {
   return this.http.put<Category>(`${this.url}/api/Categories/${id}`,updateCategoruRequest);
  }

  deleteCategory(id:string):Observable<Category>
  {
    return this.http.delete<Category>(`${this.url}/api/Categories/${id}`);
  }

}
