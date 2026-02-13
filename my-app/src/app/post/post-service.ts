import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Post } from './post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiURL = "http://localhost:9090/api";

  constructor(private http: HttpClient) { }

   getFlashData(): Observable<any> {
    return this.http.get<any>(this.apiURL + "/products/flash");
  }

  getPosts(): Observable<Post[]>{
    return this.http.get<Post[]>(this.apiURL+"/products");
  }

  createPost(data: Post): Observable<Post>{
    return this.http.post<Post>(this.apiURL+"/products", data);
  }

  findPost(id: string): Observable<Post>{
    return this.http.get<Post>(this.apiURL+"/products/" + id);
  }

  updatePost(id:string, data: Post): Observable<Post>{
    return this.http.put<Post>(this.apiURL+"/products/" + id, data);
  }

  deletePost(id: number): Observable<void>{
    return this.http.delete<void>(this.apiURL+"/products/" + id);
  }
}
