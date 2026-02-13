import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post-service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-index',
  imports: [RouterModule],
  templateUrl: './index.html',
  styleUrls: ['./index.scss']
})
export class Index {
  posts: Post[] = [];

  constructor(private postService: PostService){}

  ngOnInit(): void{
   
//     this.postService.getFlashData().subscribe({
//   next: (res) => console.log(res),
//   error: (err) => console.error(err)
// });
 this.loadPosts();
  }

  deletePost(id: number){
    if(confirm("Are you sure to remove this post?")){
      this.postService.deletePost(id).subscribe(()=>{
          this.loadPosts();
      });
    }
  }

  loadPosts(){
      this.postService.getPosts().subscribe((data: Post[]) => {
            this.posts = data;
          })
  }

}